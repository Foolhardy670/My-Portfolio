// Lighthouse scores for the production build, with the default mobile preset.
//
//   npm run check:lighthouse                  both pages
//   npm run check:lighthouse -- --page=home   one page (home or system)
//
// Lighthouse is fetched with npx the first time, so it is not a dependency of
// this project. It drives the Chromium that Playwright installed.
//
// Writes lighthouse-<page>.report.html and .json to compare-output/ and prints
// the four scores. Exits 1 if one is under its definition-of-done minimum.
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { PAGES, parseArgs, ROOT, startServer } from './lib/session.mjs'

const OUT_DIR = join(ROOT, 'compare-output')
const LIGHTHOUSE = 'lighthouse@13'

/** Category id, printed name and the lowest passing score. */
const CATEGORIES = [
  ['performance', 'Performance', 90],
  ['accessibility', 'Accessibility', 95],
  ['best-practices', 'Best Practices', 95],
  ['seo', 'SEO', 95],
]

function run(command, commandArgs, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, commandArgs, { env, stdio: ['ignore', 'inherit', 'inherit'] })
    child.on('error', reject)
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`${command} exited with code ${code}`)),
    )
  })
}

async function audit(name, url) {
  const outputPath = join(OUT_DIR, `lighthouse-${name}`)
  await run(
    'npx',
    [
      '--yes',
      LIGHTHOUSE,
      url,
      '--quiet',
      '--no-enable-error-reporting',
      '--chrome-flags=--headless=new',
      `--only-categories=${CATEGORIES.map(([id]) => id).join(',')}`,
      '--output=json',
      '--output=html',
      `--output-path=${outputPath}`,
    ],
    { ...process.env, CHROME_PATH: chromium.executablePath() },
  )
  return JSON.parse(readFileSync(`${outputPath}.report.json`, 'utf8'))
}

const args = parseArgs()
const names = args.page ? [args.page] : Object.keys(PAGES)
for (const name of names) {
  if (!PAGES[name]) throw new Error(`Unknown page "${name}". Use one of: ${Object.keys(PAGES).join(', ')}.`)
}

mkdirSync(OUT_DIR, { recursive: true })
const server = await startServer()
let failed = false

try {
  for (const name of names) {
    const report = await audit(name, server.origin + PAGES[name].route)

    const scores = CATEGORIES.map(([id, title, minimum]) => {
      const score = Math.round(report.categories[id].score * 100)
      const under = score < minimum
      failed ||= under
      return `${title} ${score}${under ? ` (under ${minimum})` : ''}`
    })
    console.log(`${name.padEnd(8)} ${scores.join('   ')}`)

    // Scored audits that lost points, so a drop can be traced without opening the report.
    for (const [id] of CATEGORIES) {
      for (const ref of report.categories[id].auditRefs) {
        const result = report.audits[ref.id]
        if (ref.weight > 0 && result.score !== null && result.score < 1) {
          const value = result.displayValue ? `: ${result.displayValue}` : ''
          console.log(`  ${id}: ${result.title}${value}`)
        }
      }
    }
  }
  console.log(`\nReports written to ${OUT_DIR}`)
} finally {
  await server.close()
}

process.exit(failed ? 1 : 0)
