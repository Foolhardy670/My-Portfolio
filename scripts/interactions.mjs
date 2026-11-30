// Behaviour checks for both pages: the things a screenshot cannot show.
//
//   npm run check:interactions
//
// 1. Hover   every homepage link and project card ends in the same state as in the reference
// 2. Motion  marquee and status pulse run as in the reference, and stop under reduced motion
// 3. Keys    on each page, Tab visits every control in reading order, starting at the
//            skip link, and each one shows the bone focus ring
// 4. Targets on each page, every link and button can be clicked across at least 44px
// 5. Links   every in-page anchor has a target, and the route links work
// 6. System  the /system specimens behave, and its [KCS] mark leads home
// 7. Widths  no horizontal scroll on either page at 320 to 1440 wide, and the
//            annotation layer hides at 760px
// 8. Names   on each page, heading levels never skip, a link's accessible name
//            contains the text on screen, and no two links share a name but
//            lead to different places; the /system title clears its intro
//
// Homepage links are paired with the reference by order, so this works on a
// half-built page: it checks as many as exist. Exits 1 on any problem.
import { openPage, PAGES, referenceUrl, startSession } from './lib/session.mjs'

const DESKTOP = { width: 1440, height: 900 }
const PHONE = { width: 390, height: 844 }
const BONE = 'rgb(237, 235, 229)'
const SMOKE = 'rgb(133, 132, 126)'
// Links the build has and the reference does not: the skip link, and the
// footer credit that leads to /system. They are left out when pairing by
// order and checked on their own in section 5.
const PAIRED_LINKS = 'a:not(.skip-link):not([href="/system"])'
let problems = 0

const ok = (label) => console.log(`  ok    ${label}`)
const bad = (label, details = []) => {
  problems += 1
  console.log(`  FAIL  ${label}`)
  for (const d of details) console.log(`          ${d}`)
}
const diff = (a, b, keys) => keys.filter((k) => a[k] !== b[k]).map((k) => `${k}: ${a[k]} → ${b[k]}`)

/** Runs in the page. */
const readStyle = (el) => {
  const cs = getComputedStyle(el)
  return {
    color: cs.color,
    background: cs.backgroundColor,
    borderTop: cs.borderTopColor,
    borderBottom: cs.borderBottomColor,
    transform: cs.transform,
    transition: `${cs.transitionProperty} / ${cs.transitionDuration} / ${cs.transitionTimingFunction}`,
    animation: `${cs.animationName} / ${cs.animationDuration} / ${cs.animationTimingFunction} / ${cs.animationIterationCount}`,
  }
}
const name = (el) =>
  (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 28)

const session = await startSession()
const refUrl = referenceUrl(PAGES.home.ref)
const appUrl = session.origin + PAGES.home.route
const systemUrl = session.origin + PAGES.system.route

/** 3. Tab through every control on a page. */
async function checkKeyboard(title, url) {
  console.log(`\nKeyboard, ${title}`)
  const { page, context } = await openPage(session.browser, url, DESKTOP)
  const expected = await page.evaluate((nameSrc) => {
    const name = new Function(`return ${nameSrc}`)()
    return [...document.querySelectorAll('a[href], button')].map(name)
  }, name.toString())
  const visited = []
  for (let i = 0; i < expected.length; i++) {
    await page.keyboard.press('Tab')
    // Focus scrolls the control into view, and the page scrolls smoothly. Wait for it to stop.
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          let last = -1
          let still = 0
          const tick = () => {
            still = window.scrollY === last ? still + 1 : 0
            last = window.scrollY
            still >= 6 ? resolve() : requestAnimationFrame(tick)
          }
          tick()
        }),
    )
    visited.push(
      await page.evaluate((nameSrc) => {
        const name = new Function(`return ${nameSrc}`)()
        const el = document.activeElement
        const cs = getComputedStyle(el)
        const box = el.getBoundingClientRect()
        return {
          name: name(el),
          ring: `${cs.outlineWidth} ${cs.outlineStyle} ${cs.outlineColor} +${cs.outlineOffset}`,
          radius: cs.borderTopLeftRadius,
          inView: box.top >= 0 && box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth,
        }
      }, name.toString()),
    )
  }
  visited[0]?.name === 'Skip to content' ? ok('first Tab stop is the skip link') : bad(`first Tab stop is "${visited[0]?.name}"`)
  const order = visited.map((v) => v.name)
  JSON.stringify(order) === JSON.stringify(expected)
    ? ok(`Tab follows reading order through ${order.length} controls`)
    : bad('Tab order differs from reading order', [`expected: ${expected.join(' · ')}`, `visited:  ${order.join(' · ')}`])
  const noRing = visited.filter((v) => v.ring !== `2px solid ${BONE} +4px`)
  noRing.length ? bad('focus ring missing or wrong', noRing.map((v) => `${v.name}: ${v.ring}`)) : ok('every control shows the 2px bone ring with a 4px gap')
  const offscreen = visited.filter((v) => !v.inView)
  offscreen.length ? bad('focused control is outside the viewport', offscreen.map((v) => v.name)) : ok('every focused control is scrolled into view')
  console.log(`        order: ${order.join(' · ')}`)

  // The skip link lands on <main> and the page does not navigate.
  await page.reload({ waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(300)
  const landed = await page.evaluate(() => ({ hash: location.hash, target: !!document.querySelector('main#main') }))
  landed.hash === '#main' && landed.target ? ok('skip link jumps to #main') : bad(`skip link went to "${landed.hash}"`)
  await context.close()
}

/** 4. Measure what can actually be clicked around every link and button. */
async function checkTargets(title, url) {
  for (const viewport of [DESKTOP, PHONE]) {
    console.log(`\nHit targets, ${title} at ${viewport.width} wide`)
    const { page, context } = await openPage(session.browser, url, viewport)
    const targets = await page.evaluate((nameSrc) => {
      const name = new Function(`return ${nameSrc}`)()
      return [...document.querySelectorAll('a[href]:not(.skip-link), button')].map((el) => {
        el.scrollIntoView({ block: 'center', behavior: 'instant' })
        const box = el.getBoundingClientRect()
        const cx = box.left + box.width / 2
        const cy = box.top + box.height / 2
        const hit = (dx, dy) => el.contains(document.elementFromPoint(cx + dx, cy + dy))
        let up = 0
        while (up < 60 && hit(0, -(up + 1))) up++
        let down = 0
        while (down < 60 && hit(0, down + 1)) down++
        let left = 0
        while (left < 400 && hit(-(left + 1), 0)) left++
        let right = 0
        while (right < 400 && hit(right + 1, 0)) right++
        return {
          name: name(el),
          box: Math.round(box.height),
          boxWidth: Math.round(box.width),
          clickable: up + down + 1,
          clickableWidth: left + right + 1,
        }
      })
    }, name.toString())
    const small = targets.filter((t) => t.clickable < 44 || t.clickableWidth < 44)
    small.length
      ? bad(`${small.length} target(s) under 44px`, small.map((t) => `${t.name}: ${t.clickableWidth} wide, ${t.clickable} tall clickable (${t.boxWidth} by ${t.box} visible)`))
      : ok(`all ${targets.length} targets are at least 44 by 44px`)
    const enlarged = targets.filter((t) => t.clickable > t.box + 1 || t.clickableWidth > t.boxWidth + 1)
    if (enlarged.length) {
      console.log(`        enlarged invisibly: ${enlarged.map((t) => `${t.name} ${t.boxWidth}×${t.box}→${t.clickableWidth}×${t.clickable}`).join(' · ')}`)
    }
    await context.close()
  }
}

try {
  /* ------------------------------------------------------------ 1. Hover */
  for (const reducedMotion of ['no-preference', 'reduce']) {
    console.log(`\nHover, prefers-reduced-motion: ${reducedMotion}`)
    const ref = await openPage(session.browser, refUrl, { ...DESKTOP, reducedMotion })
    const app = await openPage(session.browser, appUrl, { ...DESKTOP, reducedMotion })
    const refLinks = ref.page.locator('a')
    const appLinks = app.page.locator(PAIRED_LINKS)
    const count = Math.min(await refLinks.count(), await appLinks.count())

    for (let i = 0; i < count; i++) {
      const a = refLinks.nth(i)
      const b = appLinks.nth(i)
      const label = await b.evaluate(name)
      const restDiff = diff(await a.evaluate(readStyle), await b.evaluate(readStyle), ['transition'])
      await a.hover()
      await b.hover()
      await ref.page.waitForTimeout(350)
      await app.page.waitForTimeout(350)
      const after = await b.evaluate(readStyle)
      const hoverDiff = diff(await a.evaluate(readStyle), after, ['color', 'background', 'borderTop', 'borderBottom', 'transform'])
      await ref.page.mouse.move(0, 0)
      await app.page.mouse.move(0, 0)
      const all = [...restDiff.map((d) => `at rest, ${d}`), ...hoverDiff.map((d) => `hovered, ${d}`)]
      all.length ? bad(`link "${label}"`, all) : ok(`link "${label}"  →  ${after.color}${after.transform === 'none' ? '' : ', lifted'}`)
    }

    const refCards = ref.page.locator('article.rl-card')
    const appCards = app.page.locator('article.rl-card')
    const cards = Math.min(await refCards.count(), await appCards.count())
    for (let i = 0; i < cards; i++) {
      const read = (el) => ({
        border: getComputedStyle(el).borderTopColor,
        cardTransition: `${getComputedStyle(el).transitionProperty} / ${getComputedStyle(el).transitionDuration}`,
        lifts: [...el.querySelectorAll('.rl-lift')].map((l) => getComputedStyle(l).transform).join(' | '),
        liftTransition: [...el.querySelectorAll('.rl-lift')].map((l) => `${getComputedStyle(l).transitionProperty} / ${getComputedStyle(l).transitionDuration} / ${getComputedStyle(l).transitionTimingFunction}`).join(' | '),
      })
      const restDiff = diff(await refCards.nth(i).evaluate(read), await appCards.nth(i).evaluate(read), ['cardTransition', 'liftTransition'])
      // Hover the card's text column, clear of any link inside it.
      await refCards.nth(i).hover({ position: { x: 40, y: 40 } })
      await appCards.nth(i).hover({ position: { x: 40, y: 40 } })
      await ref.page.waitForTimeout(750)
      await app.page.waitForTimeout(750)
      const after = await appCards.nth(i).evaluate(read)
      const hoverDiff = diff(await refCards.nth(i).evaluate(read), after, ['border', 'lifts'])
      await ref.page.mouse.move(0, 0)
      await app.page.mouse.move(0, 0)
      const all = [...restDiff.map((d) => `at rest, ${d}`), ...hoverDiff.map((d) => `hovered, ${d}`)]
      all.length ? bad(`card ${i + 1}`, all) : ok(`card ${i + 1}  →  border ${after.border}, previews ${after.lifts}`)
    }
    if (await refLinks.count() !== await appLinks.count()) {
      console.log(`  note  ${await appLinks.count()} of the reference's ${await refLinks.count()} links exist so far`)
    }

    /* ---------------------------------------------------------- 2. Motion */
    console.log(`\nMotion, prefers-reduced-motion: ${reducedMotion}`)
    for (const selector of ['.rl-marquee', '.rl-pulse']) {
      const n = Math.min(await ref.page.locator(selector).count(), await app.page.locator(selector).count())
      for (let i = 0; i < n; i++) {
        const a = await ref.page.locator(selector).nth(i).evaluate(readStyle)
        const b = await app.page.locator(selector).nth(i).evaluate(readStyle)
        const d = diff(a, b, ['animation'])
        d.length ? bad(`${selector} ${i + 1}`, d) : ok(`${selector} ${i + 1}  →  ${b.animation}`)
      }
    }
    const track = app.page.locator('.rl-marquee').first()
    if (await track.count()) {
      const x = () => track.evaluate((el) => el.getBoundingClientRect().x)
      const first = await x()
      await app.page.waitForTimeout(400)
      const moved = (await x()) !== first
      const shouldMove = reducedMotion === 'no-preference'
      moved === shouldMove ? ok(`marquee ${moved ? 'is moving' : 'is still'}`) : bad(`marquee ${moved ? 'is moving' : 'is still'}, expected the opposite`)
      const seam = await track.evaluate((el) => el.children[1].getBoundingClientRect().x - el.children[0].getBoundingClientRect().x - el.getBoundingClientRect().width / 2)
      Math.abs(seam) < 0.01 ? ok('marquee loop is seamless: the second group starts at exactly half the track') : bad(`marquee loop has a ${seam}px seam`)
    }
    await ref.context.close()
    await app.context.close()
  }

  /* ------------------------------------------------- 3. Keys, 4. Targets */
  await checkKeyboard('homepage', appUrl)
  await checkKeyboard('/system', systemUrl)
  await checkTargets('homepage', appUrl)
  await checkTargets('/system', systemUrl)

  /* ----------------------------------------------------------- 5. Links */
  console.log('\nLinks')
  {
    const { page, context, consoleMessages } = await openPage(session.browser, appUrl, { ...DESKTOP, reducedMotion: 'no-preference' })

    const dangling = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .filter((a) => !document.getElementById(a.getAttribute('href').slice(1)))
        .map((a) => a.getAttribute('href')),
    )
    dangling.length ? bad('in-page links with no target', dangling) : ok('every in-page link has a target')

    const external = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="http"]')]
        .filter((a) => a.target !== '_blank' || a.rel !== 'noopener')
        .map((a) => a.href),
    )
    external.length ? bad('external links without target="_blank" rel="noopener"', external) : ok('every external link opens in a new tab with rel="noopener"')

    const credit = page.locator('a[href="/system"]')
    if (await credit.count()) {
      const rest = await credit.evaluate((el) => getComputedStyle(el).color)
      await credit.hover()
      await page.waitForTimeout(350)
      const hovered = await credit.evaluate((el) => getComputedStyle(el).color)
      rest === SMOKE && hovered === BONE ? ok('footer credit: Smoke at rest, Bone on hover') : bad(`footer credit colours: ${rest} → ${hovered}`)

      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
      await credit.click()
      await page.waitForURL('**/system')
      await page.waitForTimeout(200)
      const arrived = await page.evaluate(() => ({ path: location.pathname, y: window.scrollY, title: document.title }))
      arrived.path === '/system' && arrived.y === 0
        ? ok(`footer credit opens /system at the top of the page ("${arrived.title}")`)
        : bad(`footer credit landed on ${arrived.path} at scrollY ${arrived.y}`)

      await page.goBack()
      await page.waitForTimeout(300)
      const back = await page.evaluate(() => ({ path: location.pathname, title: document.title, h1: !!document.querySelector('h1') }))
      back.path === '/' && back.h1 ? ok(`Back returns to the homepage ("${back.title}")`) : bad(`Back landed on ${back.path}`)
    }

    await page.goto(session.origin + '/projects', { waitUntil: 'networkidle' })
    const redirected = await page.evaluate(() => location.pathname)
    redirected === '/' ? ok('an unknown path redirects to the homepage') : bad(`/projects stayed on ${redirected}`)

    consoleMessages.length ? bad('console output', consoleMessages) : ok('console is clean')
    await context.close()
  }

  /* ---------------------------------------------------------- 6. System */
  console.log('\nThe /system page')
  {
    const { page, context, consoleMessages } = await openPage(session.browser, systemUrl, { ...DESKTOP, reducedMotion: 'no-preference' })
    const read = (el) => {
      const cs = getComputedStyle(el)
      return `${cs.backgroundColor} | ${cs.color} | ${cs.borderTopColor} | ${cs.transform}`
    }

    // Specimen buttons: REST ones are live, HOVER and FOCUS ones are pinned.
    const buttons = page.locator('main button')
    const all = await buttons.evaluateAll((els) => els.map((el) => ({ type: el.type, caption: el.previousElementSibling?.textContent ?? '' })))
    all.length === 5 && all.every((b) => b.type === 'button')
      ? ok('the five specimen buttons are real <button type="button"> elements')
      : bad(`expected five type="button" specimens, found ${all.length}`)
    for (let i = 0; i < all.length; i++) {
      const before = await buttons.nth(i).evaluate(read)
      await buttons.nth(i).hover()
      await page.waitForTimeout(350)
      const after = await buttons.nth(i).evaluate(read)
      await page.mouse.move(0, 0)
      await page.waitForTimeout(350)
      const live = all[i].caption.includes('REST')
      const changed = before !== after
      changed === live
        ? ok(`"${all[i].caption}" ${live ? 'reacts to a real hover' : 'stays pinned under a real hover'}`)
        : bad(`"${all[i].caption}" ${changed ? 'changed' : 'did not change'} on hover`, [`${before}  →  ${after}`])
    }

    const external = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="http"]')]
        .filter((a) => a.target !== '_blank' || a.rel !== 'noopener')
        .map((a) => a.href),
    )
    external.length ? bad('external links without target="_blank" rel="noopener"', external) : ok('every external link opens in a new tab with rel="noopener"')

    const outline = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      landmarks: ['header', 'main', 'footer'].map((tag) => `${document.querySelectorAll(tag).length} ${tag}`).join(', '),
    }))
    outline.h1 === 1 ? ok(`one h1; landmarks: ${outline.landmarks}`) : bad(`${outline.h1} h1 elements`)

    // The [KCS] mark is the way home.
    await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }))
    const home = page.locator('header a[href="/"]')
    const rest = await home.evaluate(read)
    await home.hover()
    await page.waitForTimeout(350)
    rest === (await home.evaluate(read)) ? ok('[KCS] mark has no hover state, like the mark in the homepage nav') : bad('[KCS] mark changes on hover')
    await home.click()
    await page.waitForURL(session.origin + '/')
    await page.waitForTimeout(200)
    const arrived = await page.evaluate(() => ({ path: location.pathname, y: window.scrollY, title: document.title, h1: document.querySelector('h1')?.textContent }))
    arrived.path === '/' && arrived.y === 0
      ? ok(`[KCS] mark opens the homepage at the top ("${arrived.title}")`)
      : bad(`[KCS] mark landed on ${arrived.path} at scrollY ${arrived.y}`)
    await page.goBack()
    await page.waitForTimeout(300)
    const back = await page.evaluate(() => ({ path: location.pathname, title: document.title }))
    back.path === '/system' ? ok(`Back returns to /system ("${back.title}")`) : bad(`Back landed on ${back.path}`)

    consoleMessages.length ? bad('console output', consoleMessages) : ok('console is clean')
    await context.close()
  }

  /* ---------------------------------------------------------- 7. Widths */
  console.log('\nWidths')
  for (const [title, url] of [['homepage', appUrl], ['/system', systemUrl]]) {
    const wide = []
    for (const width of [320, 390, 768, 1024, 1280, 1440]) {
      const { page, context } = await openPage(session.browser, url, { width, height: 900 })
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
      if (scrollWidth > width) wide.push(`${width}: page is ${scrollWidth}px wide`)
      await context.close()
    }
    wide.length ? bad(`${title} scrolls sideways`, wide) : ok(`${title}: no horizontal scroll at 320, 390, 768, 1024, 1280 or 1440`)

    const shown = {}
    for (const width of [760, 761]) {
      const { page, context } = await openPage(session.browser, url, { width, height: 900 })
      shown[width] = await page.evaluate(() => {
        const marks = [...document.querySelectorAll('.rl-annot')]
        return { total: marks.length, visible: marks.filter((m) => getComputedStyle(m).display !== 'none').length }
      })
      await context.close()
    }
    shown[760].total > 0 && shown[760].visible === 0 && shown[761].visible === shown[761].total
      ? ok(`${title}: all ${shown[761].total} annotation(s) show at 761 wide and hide at 760`)
      : bad(`${title}: annotations visible at 760: ${shown[760].visible} of ${shown[760].total}; at 761: ${shown[761].visible} of ${shown[761].total}`)
  }

  /* ----------------------------------------------------------- 8. Names */
  console.log('\nNames and outline')
  for (const [title, url] of [['homepage', appUrl], ['/system', systemUrl]]) {
    const { page, context } = await openPage(session.browser, url, DESKTOP)
    const found = await page.evaluate(() => {
      const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
      const levels = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) => ({
        level: Number(h.tagName[1]),
        text: h.textContent.replace(/\s+/g, ' ').trim().slice(0, 32),
      }))
      const skips = []
      levels.forEach((h, i) => {
        const previous = i === 0 ? 0 : levels[i - 1].level
        if (h.level > previous + 1) skips.push(`h${previous || '(none)'} → h${h.level} "${h.text}"`)
      })

      const links = [...document.querySelectorAll('a[href]')].map((a) => {
        const shown = a.innerText.replace(/\s+/g, ' ').trim()
        return { label: a.getAttribute('aria-label'), name: a.getAttribute('aria-label') ?? shown, shown, href: a.href }
      })
      const labelled = links.filter((l) => l.label !== null)
      const mismatched = labelled
        .filter((l) => !squash(l.label).includes(squash(l.shown)))
        .map((l) => `"${l.shown}" is named "${l.label}"`)
      const places = new Map()
      for (const l of links) places.set(l.name, (places.get(l.name) ?? new Set()).add(l.href))
      const shared = [...places].filter(([, hrefs]) => hrefs.size > 1).map(([name, hrefs]) => `"${name}" leads to ${hrefs.size} places`)
      return { headings: levels.length, skips, labelled: labelled.length, mismatched, shared }
    })
    found.skips.length ? bad(`${title}: heading levels skip`, found.skips) : ok(`${title}: ${found.headings} headings, no level skipped`)
    found.mismatched.length
      ? bad(`${title}: accessible names that leave out the text on screen`, found.mismatched)
      : ok(`${title}: all ${found.labelled} aria-label(s) on links contain the text on screen`)
    found.shared.length ? bad(`${title}: one name, several destinations`, found.shared) : ok(`${title}: no two links share a name and differ in destination`)
    await context.close()
  }

  {
    const overlaps = []
    const widths = [1024, 1440, 1920]
    for (const width of widths) {
      const { page, context } = await openPage(session.browser, systemUrl, { width, height: 900 })
      const gap = await page.evaluate(() => {
        const word = document.querySelector('h1 > span').getBoundingClientRect()
        const intro = document.querySelector('h1 + p').getBoundingClientRect()
        const apart = intro.top >= word.bottom || intro.left >= word.right
        return apart ? null : `word ends at x ${Math.round(word.right)}, y ${Math.round(word.bottom)}; intro starts at x ${Math.round(intro.left)}, y ${Math.round(intro.top)}`
      })
      if (gap) overlaps.push(`${width}: ${gap}`)
      await context.close()
    }
    overlaps.length ? bad('/system title covers its intro', overlaps) : ok(`/system: the title clears its intro at ${widths.join(', ')}`)
  }
} finally {
  await session.close()
}

console.log(`\n${problems === 0 ? 'All behaviour checks passed.' : `${problems} problem(s).`}`)
process.exit(problems === 0 ? 0 : 1)
