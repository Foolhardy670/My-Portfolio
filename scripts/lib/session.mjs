// Shared plumbing for the verification scripts: serve the production build,
// launch a browser, and open pages in a settled state.
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'

export const ROOT = resolve(import.meta.dirname, '..', '..')
export const REFERENCE_DIR = join(ROOT, 'design-reference')

/** The reference export and the route that implements it. */
export const PAGES = {
  home: { ref: 'homepage.html', route: '/' },
  system: { ref: 'design-system.html', route: '/system' },
}

/** Parses `--key=value` and bare `--flag` arguments. */
export function parseArgs(argv = process.argv.slice(2)) {
  const args = {}
  for (const arg of argv) {
    const match = /^--([^=]+)(?:=(.*))?$/.exec(arg)
    if (match) args[match[1]] = match[2] ?? true
  }
  return args
}

export function referenceUrl(file) {
  return pathToFileURL(join(REFERENCE_DIR, file)).href
}

/** Serves `dist/` with `vite preview`. */
export async function startServer() {
  if (!existsSync(join(ROOT, 'dist', 'index.html'))) {
    throw new Error('No production build found. Run `npm run build` first.')
  }
  const server = await preview({
    root: ROOT,
    logLevel: 'error',
    preview: { port: 4173, strictPort: true, open: false },
  })
  return {
    origin: server.resolvedUrls.local[0].replace(/\/$/, ''),
    close: () => server.close(),
  }
}

/** Serves `dist/` and launches Chromium. */
export async function startSession() {
  const server = await startServer()
  const browser = await chromium.launch()
  return {
    origin: server.origin,
    browser,
    async close() {
      await browser.close()
      await server.close()
    },
  }
}

/**
 * Opens a URL the way the spec asks: fixed viewport, 1x pixels, reduced
 * motion, and every font finished loading. Returns the page and anything
 * it wrote to the console. Pass `reducedMotion: 'no-preference'` to test
 * transitions and hover motion.
 */
export async function openPage(browser, url, { width, height, reducedMotion = 'reduce' }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion,
  })
  const page = await context.newPage()
  const consoleMessages = []
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      consoleMessages.push(`${msg.type()}: ${msg.text()}`)
    }
  })
  page.on('pageerror', (error) => consoleMessages.push(`exception: ${error.message}`))

  await page.goto(url, { waitUntil: 'networkidle' })
  // Web fonts load lazily, when layout first needs them. Wait until none is still in flight.
  await page.waitForFunction(
    () => document.fonts.ready.then(() => [...document.fonts].every((f) => f.status !== 'loading')),
    null,
    { timeout: 20_000 },
  )
  return { page, context, consoleMessages }
}

/**
 * Hides everything except one element, so it lays out at the same place in
 * both documents. Lets a single section be compared before the pages around
 * it are finished. Returns the element's box, or null if it is missing.
 */
export async function isolate(page, selector) {
  return page.evaluate((sel) => {
    let el = document.querySelector(sel)
    if (!el) return null
    const target = el
    while (el.parentElement && el !== document.body) {
      for (const sibling of el.parentElement.children) {
        if (sibling !== el && !['SCRIPT', 'STYLE', 'LINK'].includes(sibling.tagName)) {
          sibling.style.setProperty('display', 'none', 'important')
        }
      }
      el = el.parentElement
    }
    window.scrollTo(0, 0)
    const box = target.getBoundingClientRect()
    return { x: box.x, y: box.y + window.scrollY, width: box.width, height: box.height }
  }, selector)
}
