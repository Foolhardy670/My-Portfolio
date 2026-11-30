// Visual diff of the production build against the design reference.
//
//   npm run compare                       full pages: home at 1440 and 390, system at 1440
//   npm run compare -- --only=home-1440   one of those
//
// One section at a time (useful while the pages are still being built):
//   npm run compare -- --page=system --ref-sel="body > div > section:nth-of-type(4)" --app-sel="main > section:nth-of-type(4)"
//
// Only the top of a page, in place (no isolation), or a page at another width:
//   npm run compare -- --only=home-1440 --top=1155
//   npm run compare -- --page=home --width=768 --top=1060
//
// Writes <name>.ref.png, <name>.app.png and <name>.diff.png to compare-output/
// and prints the share of mismatched pixels. Exits 1 if a gated target is over 1%.
//
// system-1440 leaves the title block out of the comparison. The build stacks
// the title above the intro where the design sets them side by side, on
// purpose (DESIGN_AUDIT.md, section 20), so that band can never match. It is
// cut from both screenshots and everything above and below it is compared.
// The two bands differ in height by a fraction of a pixel, which would put
// everything after them on a different sub-pixel position and blur the
// result, so the build's band is padded by that fraction (always under 1px)
// before its screenshot. The line printed under the result says by how much.
// The .ref.png and .app.png files are still the whole pages.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { isolate, openPage, PAGES, parseArgs, referenceUrl, ROOT, startSession } from './lib/session.mjs'

const OUT_DIR = join(ROOT, 'compare-output')
const MAX_MISMATCH = 1 // percent, at 1440

const FULL_PAGES = [
  { name: 'home-1440', page: 'home', width: 1440, height: 900, gate: true },
  { name: 'home-390', page: 'home', width: 390, height: 844, gate: false },
  {
    name: 'system-1440',
    page: 'system',
    width: 1440,
    height: 900,
    gate: true,
    // The title block and the principles after it, in each document.
    cut: {
      label: 'title block left out',
      ref: ['body > div > div:nth-of-type(2)', 'body > div > div:nth-of-type(3)'],
      app: ['main > div:nth-of-type(1)', 'main > div:nth-of-type(2)'],
    },
  },
]

// A cut stops this far above the block that follows it, so marks that hang
// over that block's top edge (the registration crosses) stay in the picture.
const CUT_MARGIN = 16

const args = parseArgs()

function targets() {
  if (args['ref-sel'] || args['app-sel']) {
    if (!args.page || !args['ref-sel'] || !args['app-sel']) {
      throw new Error('Section mode needs --page, --ref-sel and --app-sel.')
    }
    const width = Number(args.width ?? 1440)
    return [
      {
        name: args.name ?? `${args.page}-${width}-section`,
        page: args.page,
        width,
        height: Number(args.height ?? 900),
        gate: false,
        refSel: args['ref-sel'],
        appSel: args['app-sel'],
      },
    ]
  }
  if (args.page) {
    // A full page at a width that is not one of the three standard targets.
    const width = Number(args.width ?? 1440)
    return [
      {
        name: args.name ?? `${args.page}-${width}`,
        page: args.page,
        width,
        height: Number(args.height ?? 900),
        gate: false,
      },
    ]
  }
  return args.only ? FULL_PAGES.filter((t) => t.name === args.only) : FULL_PAGES
}

/** Document position of the top of each of two elements, unrounded. */
async function measureTops(page, selectors, url) {
  const tops = await page.evaluate(
    (sels) =>
      sels.map((sel) => {
        const el = document.querySelector(sel)
        return el ? el.getBoundingClientRect().top + window.scrollY : null
      }),
    selectors,
  )
  if (tops.includes(null)) throw new Error(`Cut selectors "${selectors.join('" and "')}" do not both match at ${url}`)
  return tops
}

/**
 * Works out which rows to cut: from the top of the first element to just
 * above the top of the second. With `alignTo` (where the second element
 * starts in the reference), first pads the first element so the second
 * starts on the same fraction of a pixel.
 */
async function measureCut(page, selectors, url, alignTo) {
  let tops = await measureTops(page, selectors, url)
  let nudge = 0
  if (alignTo !== undefined) {
    nudge = (((alignTo - tops[1]) % 1) + 1) % 1
    if (nudge > 0) {
      await page.evaluate(
        ([sel, extra]) => {
          const el = document.querySelector(sel)
          el.style.paddingBottom = `${parseFloat(getComputedStyle(el).paddingBottom) + extra}px`
        },
        [selectors[0], nudge],
      )
      tops = await measureTops(page, selectors, url)
    }
  }
  return { from: Math.round(tops[0]), to: Math.round(tops[1]) - CUT_MARGIN, end: tops[1], nudge }
}

/** Returns the image without rows `from` (included) to `to` (excluded). */
function removeRows(png, { from, to }) {
  const out = new PNG({ width: png.width, height: png.height - (to - from) })
  PNG.bitblt(png, out, 0, 0, png.width, from, 0, 0)
  PNG.bitblt(png, out, 0, to, png.width, png.height - to, 0, from)
  return out
}

async function capture(browser, url, target, selector, cutSelectors, alignTo) {
  const { page, context, consoleMessages } = await openPage(browser, url, target)
  let clip
  if (selector) {
    const box = await isolate(page, selector)
    if (!box) throw new Error(`Nothing matches "${selector}" at ${url}`)
    clip = {
      x: Math.floor(box.x),
      y: Math.floor(box.y),
      width: Math.ceil(box.width),
      height: Math.ceil(box.height),
    }
  }
  if (!selector && args.top) {
    clip = { x: 0, y: 0, width: target.width, height: Number(args.top) }
  }
  const cut = cutSelectors && !clip ? await measureCut(page, cutSelectors, url, alignTo) : null
  const buffer = await page.screenshot({ fullPage: true, clip, animations: 'disabled', scale: 'css' })
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  await context.close()
  const whole = PNG.sync.read(buffer)
  return { png: cut ? removeRows(whole, cut) : whole, buffer, consoleMessages, scrollWidth, cut }
}

/** Pads an image to a larger canvas with a colour neither page uses, so missing area counts as a mismatch. */
function pad(png, width, height) {
  if (png.width === width && png.height === height) return png
  const out = new PNG({ width, height })
  for (let i = 0; i < out.data.length; i += 4) {
    out.data[i] = 255
    out.data[i + 1] = 0
    out.data[i + 2] = 255
    out.data[i + 3] = 255
  }
  PNG.bitblt(png, out, 0, 0, Math.min(png.width, width), Math.min(png.height, height), 0, 0)
  return out
}

const session = await startSession()
mkdirSync(OUT_DIR, { recursive: true })
let failed = false

try {
  for (const target of targets()) {
    const { ref: refFile, route } = PAGES[target.page]
    const ref = await capture(session.browser, referenceUrl(refFile), target, target.refSel, target.cut?.ref)
    const app = await capture(session.browser, session.origin + route, target, target.appSel, target.cut?.app, ref.cut?.end)

    const width = Math.max(ref.png.width, app.png.width)
    const height = Math.max(ref.png.height, app.png.height)
    const a = pad(ref.png, width, height)
    const b = pad(app.png, width, height)
    const diff = new PNG({ width, height })
    const mismatched = pixelmatch(a.data, b.data, diff.data, width, height, { threshold: 0.1 })
    const percent = (mismatched / (width * height)) * 100

    writeFileSync(join(OUT_DIR, `${target.name}.ref.png`), ref.buffer)
    writeFileSync(join(OUT_DIR, `${target.name}.app.png`), app.buffer)
    writeFileSync(join(OUT_DIR, `${target.name}.diff.png`), PNG.sync.write(diff))

    const over = target.gate && percent > MAX_MISMATCH
    failed ||= over
    const sizeNote =
      ref.png.width === app.png.width && ref.png.height === app.png.height
        ? `${width}×${height}`
        : `reference ${ref.png.width}×${ref.png.height}, build ${app.png.width}×${app.png.height}`
    console.log(
      `${target.name.padEnd(22)} ${percent.toFixed(3).padStart(7)}% mismatched  (${mismatched} px, ${sizeNote})${over ? '  OVER TARGET' : ''}`,
    )
    if (app.cut) {
      console.log(
        `  ${target.cut.label}: rows ${ref.cut.from} to ${ref.cut.to} of the reference, ${app.cut.from} to ${app.cut.to} of the build (padded ${app.cut.nudge}px)`,
      )
    }
    if (!target.refSel && app.scrollWidth > target.width) {
      console.log(`  horizontal scroll: page is ${app.scrollWidth}px wide in a ${target.width}px viewport`)
    }
    for (const message of app.consoleMessages) console.log(`  console ${message}`)
  }
  console.log(`\nImages written to ${OUT_DIR}`)
} finally {
  await session.close()
}

process.exit(failed ? 1 : 0)
