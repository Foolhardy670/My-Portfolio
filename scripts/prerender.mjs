/**
 * Build-time static HTML prerendering for Vite + React.
 *
 * Renders `/` into `dist/index.html` and `/system` into `dist/system/index.html`
 * so search engines, ATS parsers, social unfurlers and no-JS clients receive
 * complete semantic HTML and route-specific metadata while React still hydrates
 * cleanly on the client.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const ROUTES = [
  {
    url: '/',
    outFile: path.join(distDir, 'index.html'),
    title: 'Christian Simpore — Product Designer & Design Engineer',
    description:
      'Product designer and design engineer in Salt Lake City. I take web and mobile products from research and design systems to production code — 2 apps shipped to the App Store.',
    canonical: 'https://christian-simpore.netlify.app/',
  },
  {
    url: '/system',
    outFile: path.join(distDir, 'system', 'index.html'),
    title: 'Redline — Design system · Christian Simpore',
    description:
      'Redline v1.0: tokens, WCAG AA/AAA contrast ratios, variable typography, 4-point spacing, component states and reduced-motion rules by Christian Simpore.',
    canonical: 'https://christian-simpore.netlify.app/system',
  },
  {
    url: '/work/slate',
    outFile: path.join(distDir, 'work', 'slate', 'index.html'),
    title: 'SLATE Case Study — Christian Simpore',
    description:
      'How I designed, built and shipped SLATE for iOS: 23 features cut, onboarding reduced from 29 taps to 4, 8 visual system versions, and 316 automated WCAG contrast checks.',
    canonical: 'https://christian-simpore.netlify.app/work/slate',
  },
]

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function applyMeta(html, route) {
  const title = escapeText(route.title)
  const titleAttr = escapeAttr(route.title)
  const descAttr = escapeAttr(route.description)
  const urlAttr = escapeAttr(route.canonical)

  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${descAttr}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${urlAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${titleAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${descAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${urlAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${titleAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${descAttr}" />`,
    )
}

try {
  execFileSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', 'dist-ssr', '--logLevel', 'warn'],
    { cwd: root, stdio: 'inherit' },
  )

  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
  const entryPath = path.join(ssrDir, 'entry-server.js')
  const { render } = await import(pathToFileURL(entryPath).href)

  for (const route of ROUTES) {
    const appHtml = render(route.url)
    const rendered = applyMeta(
      template.replace(
        '<div id="root"><!--app-html--></div>',
        `<div id="root" data-prerendered-path="${route.url}">${appHtml}</div>`,
      ),
      route,
    )
    fs.mkdirSync(path.dirname(route.outFile), { recursive: true })
    fs.writeFileSync(route.outFile, rendered, 'utf8')
    console.log(`prerendered ${route.url} → ${path.relative(root, route.outFile)} (${rendered.length} bytes)`)
  }
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true })
}
