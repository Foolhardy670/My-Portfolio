/**
 * Builds public/resume.pdf from resume/resume.html using headless Chrome.
 * Produces a native vector, ATS-parseable single-page PDF with clickable links.
 * Run with: npm run build:resume
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(import.meta.dirname, '..')
const srcPath = path.join(root, 'resume', 'resume.html')
const outPath = path.join(root, 'public', 'resume.pdf')

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage()
await page.goto(pathToFileURL(srcPath).href, { waitUntil: 'networkidle' })
await page.pdf({
  path: outPath,
  format: 'Letter',
  printBackground: true,
  preferCSSPageSize: true,
})
await browser.close()
console.log(`Generated ${outPath}`)
