/**
 * Generates the 1200×630 Redline Open Graph preview card at public/og-image.png.
 * Run with: node scripts/generate-og.mjs
 */
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve(import.meta.dirname, '..')
const outPath = path.join(root, 'public', 'og-image.png')

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@400;500&display=swap"
    rel="stylesheet"
  />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background: #0B0C0E;
      color: #EDEBE5;
      font-family: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 56px 64px 52px;
      -webkit-font-smoothing: antialiased;
    }
    .grid {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(rgba(237,235,229,0.09) 1px, transparent 1.3px);
      background-size: 24px 24px;
      pointer-events: none;
    }
    .cols {
      position: absolute;
      top: 0; bottom: 0; left: 64px; right: 64px;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      pointer-events: none;
    }
    .cols span {
      background: rgba(237,235,229,0.015);
      border-left: 1px solid rgba(237,235,229,0.035);
      border-right: 1px solid rgba(237,235,229,0.035);
    }
    .top, .mid, .bottom { position: relative; z-index: 2; }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .mark { color: #EDEBE5; font-weight: 500; }
    .mark .br { color: #FF5533; }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid rgba(94,230,176,0.34);
      color: #5EE6B0;
      font-size: 13px;
    }
    .dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #5EE6B0;
    }
    .mid {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    h1 {
      font-stretch: 125%;
      font-weight: 800;
      font-size: 104px;
      line-height: 0.88;
      letter-spacing: -0.045em;
      text-transform: uppercase;
      color: #EDEBE5;
    }
    h1 .accent { color: #FF5533; }
    .dim {
      display: flex;
      align-items: center;
      gap: 14px;
      max-width: 680px;
    }
    .dim-line {
      flex: 1;
      height: 1px;
      background: #FF5533;
      position: relative;
    }
    .dim-line::before, .dim-line::after {
      content: '';
      position: absolute;
      top: -4px;
      width: 1px;
      height: 9px;
      background: #FF5533;
    }
    .dim-line::before { left: 0; }
    .dim-line::after { right: 0; }
    .tag {
      background: #FF5533;
      color: #0B0C0E;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 5px 10px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .sub {
      font-size: 28px;
      font-weight: 500;
      line-height: 1.25;
      letter-spacing: -0.02em;
      color: #EDEBE5;
      max-width: 860px;
    }
    .sub span { color: #85847E; }
    .bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 24px;
      border-top: 1px solid rgba(237,235,229,0.12);
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #A6A59E;
    }
    .chips { display: flex; gap: 12px; }
    .chip {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid rgba(237,235,229,0.16);
      color: #EDEBE5;
      font-size: 13px;
    }
  </style>
</head>
<body>
  <div class="grid"></div>
  <div class="cols">${'<span></span>'.repeat(12)}</div>
  <div class="top">
    <div class="mark"><span class="br">[</span> KCS <span class="br">]</span> &nbsp;/&nbsp; PORTFOLIO</div>
    <div class="status"><span class="dot"></span>2 iOS Apps Live on App Store</div>
  </div>
  <div class="mid">
    <h1>Christian<br/>Simpore<span class="accent">.</span></h1>
    <div class="dim">
      <div class="dim-line"></div>
      <div class="tag">Product Designer &amp; Design Engineer</div>
      <div class="dim-line"></div>
    </div>
    <p class="sub">I design interfaces people trust — <span>then I build them in production code.</span></p>
  </div>
  <div class="bottom">
    <div class="chips">
      <span class="chip">SLATE</span>
      <span class="chip">Lumin</span>
      <span class="chip">Redline System</span>
      <span class="chip">React · SwiftUI</span>
    </div>
    <div>Salt Lake City, UT</div>
  </div>
</body>
</html>`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: outPath, type: 'png' })
await browser.close()
console.log(`Generated ${outPath}`)
