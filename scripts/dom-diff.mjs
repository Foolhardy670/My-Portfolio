// Structural diff of one subtree: the design reference against the build.
//
// Walks the same elements in both documents and compares, pair by pair, the
// tag, the text, the box (relative to the subtree root) and the computed
// styles that affect how it looks. Where the pixel diff says "something
// here is different", this says what.
//
//   npm run compare:dom -- --page=system --ref-sel="body > div > section:nth-of-type(4)" --app-sel="main > section:nth-of-type(4)"
//
// Options:
//   --width=1440 --height=900   viewport
//   --isolate                   hide everything else first (for unfinished pages)
//   --ignore=a,b                computed-style properties to skip; [name] skips an attribute
//   --tolerance=0.05            allowed box difference in px
//   --max=80                    how many differing elements to print
//
// It relies on the build keeping the reference's element structure, which
// is the rule for this port. Exits 1 if anything differs.
import { isolate, openPage, PAGES, parseArgs, referenceUrl, startSession } from './lib/session.mjs'
import { diffTrees, printFindings, snapshotTree } from './lib/structure.mjs'

const args = parseArgs()
if (!args.page || !args['ref-sel'] || !args['app-sel']) {
  console.error('Usage: npm run compare:dom -- --page=<home|system> --ref-sel="…" --app-sel="…"')
  process.exit(2)
}
const viewport = { width: Number(args.width ?? 1440), height: Number(args.height ?? 900) }

async function load(browser, url, selector) {
  const { page, context } = await openPage(browser, url, viewport)
  if (args.isolate) await isolate(page, selector)
  const tree = await snapshotTree(page, selector)
  await context.close()
  if (!tree) throw new Error(`Nothing matches "${selector}" at ${url}`)
  return tree
}

const session = await startSession()
let result
try {
  const { ref: refFile, route } = PAGES[args.page]
  const ref = await load(session.browser, referenceUrl(refFile), args['ref-sel'])
  const app = await load(session.browser, session.origin + route, args['app-sel'])
  result = diffTrees(ref, app, {
    ignore: new Set(String(args.ignore ?? '').split(',').filter(Boolean)),
    tolerance: Number(args.tolerance ?? 0.05),
  })
} finally {
  await session.close()
}

console.log(`Compared ${result.compared} element pairs at ${viewport.width}×${viewport.height}. Reference → build.`)
if (result.findings.length === 0) {
  console.log('No differences.')
  process.exit(0)
}
console.log(`${result.findings.length} element(s) differ:\n`)
printFindings(result.findings, Number(args.max ?? 80))
process.exit(1)
