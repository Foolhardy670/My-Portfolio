# Design audit — Redline portfolio

Phase 1 of the build. No code has been written. This file records what the two reference files contain, how they map to the planned file tree, and everything that is ambiguous or disagrees with the build prompt.

**How this was produced**

- Read `homepage.html` (583 lines) and `design-system.html` (331 lines) end to end.
- Extracted every colour, alpha, size, radius, shadow, gradient and class with a script, so the inventories below are complete rather than recalled.
- Rendered both files in headless Chrome at 1440, 1280, 1024, 768, 761, 760 and 390 wide (fonts loaded, reduced motion on) and measured boxes. Numbers marked *measured* come from that run.

**Where the reference files are.** They arrived in `portfolio-build-handoff/design-reference/` and were moved to `design-reference/` at the repo root in Phase 2. Line references below (`home:L86`, `ds:L231`) point into those two files.

**Status.** Decisions 1 to 5 below were all approved as recommended, and the open questions in section 12 use their listed defaults, except where section 18 says a default changed. All eight phases are complete; their results are in sections 13 to 19. The five decisions left open at the end of Phase 8 were then made and applied: section 20 has the changes, the current results and what is still to do.

---

## 1. Decisions needed before Phase 2

Everything else in this audit has a default I will follow unless told otherwise. These are the ones that change what gets built or deleted.

| # | Decision | My recommendation |
|---|---|---|
| 1 | The repo already holds a live Create React App site (React 19, `react-scripts`, Bootstrap, framer-motion, Sass, emailjs; routes `/projects`, `/about`, `/contact`; a contact form). The new build replaces all of it. | Replace in place on a new branch (`redline-rebuild`), leaving `main` untouched until you merge. Old files stay recoverable from git. |
| 2 | `public/resume.pdf` already exists and is a real one-page PDF (188 KB). The prompt calls for a TODO placeholder. | Keep the existing file. Tell me if it is out of date. |
| 3 | Column guides at ≤760px: the prompt says hide them, the reference keeps them visible (they have no `rl-annot` class). See D4. | Follow the reference, as the prompt's own tie-break rule says. |
| 4 | Six links are under the 44px hit-target minimum in the reference: the `[KCS]` mark (20px tall), the four nav links (16px) and the email link below about 980px wide (40px). See D15. | Enlarge the hit area with an invisible pseudo-element. Zero visual change, 44px targets met. |
| 5 | `/system` has no way back to the homepage in the reference. | Make the `[KCS]` mark in its header strip a link to `/`. Looks identical. |

---

## 2. Repo state

| Finding | Detail |
|---|---|
| Existing app | CRA on `main`, clean tree, remote `origin` on GitHub. 12 commits. |
| Dependencies to remove | `react-scripts`, `bootstrap`, `react-bootstrap`, `framer-motion`, `react-icons`, `sass`, `emailjs-com`, `web-vitals`, `@testing-library/*`. framer-motion is an animation library, which the prompt forbids. |
| Files to remove | `src/**` (JS + SCSS), `public/index.html`, `public/favicon.ico`, `public/logo192.png`, `public/logo512.png`, `public/manifest.json`. |
| Files to keep | `public/resume.pdf`, `public/robots.txt`. |
| Old assets | `src/assets/profile.jpg` (1.3 MB) is a candidate for the About portrait. `budget.jpg`, `crud.jpg`, `fitfuel.jpg` are candidates for the "real screenshots later" item. `weather.jpg` and `projects.jpg` belong to work that is not in the new design. |
| Build output | CRA publishes `build/`; Vite publishes `dist/`. `netlify.toml` will override whatever the Netlify UI has. |
| Node | Local is v25.8.2. I will pin a Node LTS for Netlify in `netlify.toml` so the build does not depend on the image default. |
| Handoff folder | `portfolio-build-handoff/` and `portfolio-build-handoff.zip` are untracked. I will move `design-reference/` to the repo root and leave the zip and the prompt file alone (git-ignored). |

---

## 3. Homepage: sections → components

Measured heights are at 1440 / 390. Full page: **6662px / 11298px**.

| Section | Reference | Component(s) | Height |
|---|---|---|---|
| Root wrapper | `home:L37` | `App.tsx`, `styles/base.css` | — |
| Nav | `home:L40–56` | `layout/Nav`, `ui/Button` (ghost, sm), `ui/StatusPill` dot | 81 / 149 |
| Hero | `home:L59–112` | `home/Hero`, `annotations/ColumnGuides`, `Dimension`, `SpecTag`, `CursorFlag`, `ui/Button` | 1000.33 / 1143.56 |
| Marquee | `home:L115–140` | `home/Marquee`, `annotations/Crosshair` (SVG variant) | 74 / 74 |
| Work | `home:L143–448` | `home/Work`, `ui/SectionLabel` | 2753.5 / 5919.41 |
| — Featured SLATE | `home:L154–264` | `home/FeaturedProject`, `ui/StatusPill`, `ui/StageChip`, `ui/Button`, `annotations/FrameLabel`, `previews/PhoneFrame` | card 770 |
| — — True cost screen | `home:L181–224` | `previews/SlateTrueCost`, `annotations/Dimension`, `HitBox`, `SpecTag` (mini) | 276×580 |
| — — Cashback screen | `home:L227–262` | `previews/SlateCashback` | 276×580 |
| — Card grid | `home:L267–446` | `home/ProjectCard` ×4, `ui/StageChip`, `ui/TextLink` | rows 677.19, 702.78 |
| — — FitFuel | `home:L274–300` | `previews/FitFuelPreview` | 600×400 |
| — — Budget Tracker | `home:L318–348` | `previews/BudgetPreview` | 600×400 |
| — — Task Manager | `home:L366–392` | `previews/TaskBoardPreview` | 600×400 |
| — — Lumin | `home:L411–433` | `previews/LuminPreview`, `previews/PhoneFrame`, `annotations/SpecTag` (note) | 264×560 |
| Principles | `home:L451–485` | `home/Principles`, `ui/SectionLabel`, `annotations/Crosshair` | 720.92 / 1312.61 |
| About | `home:L488–550` | `home/About`, `ui/Chip`, `annotations/Crosshair` | 1187.53 / 1861.75 |
| Contact | `home:L553–567` | `home/Contact`, `ui/TextLink`, `ui/Button` | 752.13 / 663.88 |
| Footer | `home:L570–577` | `layout/Footer` | 93 / 174 |

Two additions to the planned tree, both forced by the reference:

- `components/ui/icons.tsx` for the five frame icons that repeat: download, arrow-down, arrow-up-right, arrow-up, and the marquee crosshair. Preview-only icons stay inside their preview modules.
- `layout/Container` covers `max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding-inline: gutter`. The hero and nav add their own vertical padding.

### 3.1 Layout values by section

| Where | Values |
|---|---|
| Root | `min-height: 100vh`, bg `#0B0C0E`, colour `#EDEBE5`, `overflow-x: clip`, `-webkit-font-smoothing: antialiased` |
| Nav | header `position: relative; z-index: 3`, bottom border bone 8%. Nav padding `18px clamp(20px,4.5vw,64px)`, gap `16px 32px`, wrap. Link group gap `clamp(18px,2.6vw,40px)`. Right group gap 12px. Not sticky. |
| Hero container | padding `clamp(40px,6vw,88px) clamp(20px,4.5vw,64px) clamp(56px,7vw,96px)` |
| Column guides | absolute, `top: 0; bottom: 0`, left/right = gutter, 12 columns, `column-gap: 24px`, `pointer-events: none` |
| Meta row | flex, space-between, gap `12px 24px`, wrap |
| h1 | margin `clamp(36px,5vw,72px) 0 0` |
| Statement row | `margin-top: 96px`, `repeat(auto-fit, minmax(min(440px,100%),1fr))`, gap `40px 64px`, `align-items: end`. Right column gap 28px, paragraph `max-width: 48ch`. |
| Facts row | `margin-top: 72px`, `minmax(min(240px,100%),1fr)`, gap `0 24px`, top border bone 10%. Item `padding-top: 20px`, gap 8px. |
| Marquee | `overflow: hidden`, borders bone 10%, padding `22px 0`. Track `display: flex; width: max-content`. Group gap 36px, `padding-right: 36px`. |
| Sections | `padding: clamp(80px,9vw,128px) 0`. Contact bottom is `clamp(64px,7vw,96px)`. |
| Section header | `margin-top: 32px`, flex wrap, `align-items: flex-end`, space-between, gap `24px 48px`. Intro `max-width` 440px (Work), 420px (Principles). |
| Featured card | `margin-top: 64px`, flex wrap, border bone 10%, radius 24, bg `#121417`, `overflow: hidden`. Info `flex: 1 1 380px`, padding `clamp(28px,3.4vw,48px)`, gap 32px. Stage `flex: 1.5 1 560px`, padding `64px 32px 48px`, gap 48px, left border bone 8%. *Measured at 1440: info 528, stage 782.* |
| Card grid | `margin-top: 24px`, `minmax(min(560px,100%),1fr)`, gap 24px. *Measured: 2 × 644 at 1440, 2 × 570.4 at 1280, 1 column at 1024 and below.* |
| Card body | padding `28px 32px 32px`, gap 16px. Footer `margin-top: auto; padding-top: 16px`, top border bone 10%. |
| Principles grid | `margin-top: 64px`, `minmax(min(260px,100%),1fr)`, gap `48px 32px`. Item `padding-top: 28px`, gap 14px. |
| About grid | `margin-top: 48px`, `minmax(min(440px,100%),1fr)`, gap `48px 64px`, `align-items: start`. Right column gap 40px. |
| Contact | h2 margin `40px 0 0`. Link row `margin-top: 56px`, gap 32px. Closing line margin `40px 0 0`. |
| Footer | padding `24px` + gutter, gap `12px 32px`, top border bone 8% |

---

## 4. `/system`: sections → components

Fixed canvas: `width: 1440px; padding: 72px; min-height: 5000px`. *Measured: natural height is 5050.69px, so the `min-height` never applies and can be dropped with no visual change.* Content width is 1296.

| Section | Reference | Reuses | Notes |
|---|---|---|---|
| Header strip | `ds:L18–22` | — | `[KCS] / Design system` · `Redline v1.0` · `November 2026` |
| Title block | `ds:L24–27` | `Dimension` (horizontal), `SpecTag` | Grid `1.4fr 1fr`, gap 64. h1 180px / 0.84 / −0.05em. Tag: "The measurement is the ornament". |
| R/01–R/03 | `ds:L29–48` | `Crosshair` | 3 columns, gap 32. Title 22px 600, body 15px / 1.6. Smaller than homepage principles (24px, 16px). |
| (A) Color | `ds:L51–109` | `SectionLabel` | 9 cards, 3 columns, gap 24. Swatch 128px tall. |
| (B) Type | `ds:L112–166` | `SectionLabel`, `SpecTag` | 9 rows, grid `260px 1fr`, gap 32, padding `24px 0`. Samples at 164, 108, 80, 46, 24, 22, 17, 12, 11px. |
| (C) Structure | `ds:L169–220` | `SectionLabel`, `Dimension` | 3 cards: spacing scale, radius and elevation, layout grid |
| (D) Components | `ds:L223–296` | `Button`, `TextLink`, `SectionLabel`, `StatusPill`, `StageChip`, `Chip`, whole annotation kit | Buttons row (6 columns), labels row (3 columns), annotation kit (6 columns) |
| (E) Motion | `ds:L299–319` | `SectionLabel` | 4 columns, gap 24. No h2. |
| Footer strip | `ds:L321–325` | — | `margin-top: 96px` |

Sections are `margin-top: 112px`. Section h2 is 64px / 0.9 / −0.04em, expanded 800, uppercase. Section intro is 16px / 1.6, `max-width: 480px`.

The `<style>` block in this file holds only `body{margin:0;background:#0B0C0E}` and the two `a` colour rules. It has no hover, focus, keyframe, reduced-motion or breakpoint rules. The hover and focus buttons are static specimens.

---

## 5. Colour

### 5.1 Frame colours

| Token | Value | Used for |
|---|---|---|
| `--ink-950` | `#0B0C0E` | Ground, text on Redline |
| `--ink-925` | `#0E1013` | SLATE stage, annotation-kit stages |
| `--ink-910` | `#101114` | Principles band (homepage only, not on the sheet) |
| `--ink-900` | `#121417` | Cards, portrait, design-system panels |
| `--bone` | `#EDEBE5` | Primary text, hover fills, focus ring |
| `--ash` | `#A6A59E` | Secondary text |
| `--smoke` | `#85847E` | Labels and meta |
| `--white` | `#FFFFFF` | Hover text |
| `--rl-accent` | `#FF5533` | Redline |
| `--mint` | `#5EE6B0` | Status |

Needed but not in the prompt's token list:

| Proposed token | Value | Used for |
|---|---|---|
| `--bezel` | `#050506` | Phone frames, lift specimen |
| `--swatch-ink-1` | `#3A3A36` | Caption on the bone swatch (`ds:L75`) |
| `--swatch-ink-2` | `#1E1E1C` | Caption on the ash swatch (`ds:L80`) |

### 5.2 Alphas

Bone `rgba(237,235,229,α)`:

| α | Prompt token | Used for |
|---|---|---|
| 0.018 | none → `--guide-fill` | Column guide fill |
| 0.045 | none → `--guide-line` | Column guide borders |
| 0.06 | none → `--monogram` | KCS monogram in the portrait |
| 0.08 | `--line-nav` | Header, band, contact and footer borders; SLATE stage left border; SLATE stage chip background; portrait dot grid |
| 0.10 | `--line-subtle` | Hairlines, card borders, label rule, stage dot grid, Lumin chip background |
| 0.14 | `--line-chip` | Tool chip border |
| 0.16 | `--line-strong` | Principle rule, crosshair specimen frame, easing-curve axes |
| 0.20 | none → `--line-control-nav` | Nav Résumé button border only (`home:L53`) |
| 0.22 | `--line-control` | Ghost button border |
| 0.26 | `--line-hover` | Card hover border |
| 0.45 | none → `--line-specimen` | Radius specimens (`ds:L194–198`) |

Other alphas in the frame:

| Value | Used for |
|---|---|
| `rgba(94,230,176,0.32)` | Status pill border |
| `rgba(94,230,176,.55)` → `rgba(94,230,176,0)` | Pulse keyframes |
| `rgba(255,85,51,0.12)` | Layout-grid specimen columns. Will be `color-mix(in srgb, var(--rl-accent) 12%, transparent)` so it follows `ACCENT`. |
| `rgba(11,12,14,0.88)` | Stage chip on light stages (FitFuel, Task Manager) |
| `rgba(255,255,255,0.09)` | Bezel inner rim |
| `rgba(0,0,0,0.85)` / `0.9` / `0.95` | Device shadows: SLATE phones / Lumin phone / design-system specimens |

### 5.3 Project palettes (literals, stay inside each preview module)

| Preview | Colours |
|---|---|
| SLATE | `#F3F1EC` `#16171A` `#5D5E63` `#E5E2DA` `#E8E5DE` `#DCD8CF` `#EFECE6` `#E2DED6` `#A9A9A3` `#D6D4CD` `#FFB547` `#0F6B53` `#1E8A6C` `#D9772B` `#FFFFFF` · `rgba(22,23,26,0.06)` `rgba(0,0,0,0.2)` `rgba(0,0,0,0.08)` |
| FitFuel | stage `#CFF04A` · `#FAFAF5` `#131411` `#ECECE4` `#ECEDE5` `#5C5E55` `#2A2C26` `#9EA08F` `#C9CBBE` `#F3E3C7` `#D9E8C4` `#E6E1F5` · `rgba(40,60,0,0.55)` `rgba(19,20,17,0.08)` |
| Budget Tracker | stage `#0F1730` · `#151F3D` `#111A33` `#E8ECF8` `#9AA6C8` `#7C8DB5` `#5EE6B0` `#0B1A14` `#8EA2FF` `#FFB86B` `#C792EA` · `rgba(232,236,248,0.1)` `rgba(232,236,248,0.12)` `rgba(94,230,176,0.3)` `rgba(94,230,176,0.06)` `rgba(0,0,0,0.7)` |
| Task Manager | stage `#E9E6F2` · `#FFFFFF` `#1B1A22` `#EEEDF3` `#F6F5FA` `#E6E4EE` `#C9C2FF` `#6B6878` `#5B4BFF` `#FFB86B` `#3A2200` `#ECEAF4` `#4A4757` `#EDE9FF` `#4B3BD6` `#E3F4EC` `#17734F` `#FFF0E0` `#9A4D00` · `rgba(40,30,90,0.4)` `rgba(27,26,34,0.08)` `rgba(91,75,255,0.45)` |
| Lumin | stage `#14162A` + `rgba(233,201,139,0.12)` dot grid · `#1E2036` `#282B47` `#F1EDE4` `#B9B6CC` `#9D9AB5` `#E9C98B` · `rgba(241,237,228,0.06)` `rgba(241,237,228,0.08)` `rgba(233,201,139,0.45)` `rgba(0,0,0,0.9)` |

### 5.4 Contrast, computed

The sheet's printed ratios check out, with one small exception.

| Pair | Computed | Sheet says |
|---|---|---|
| Bone on ink-950 | 16.41 | 16.4 |
| Bone on ink-900 | 15.48 | 15.5 |
| Ash on ink-950 | 7.92 | 7.9 |
| Smoke on ink-950 | 5.22 | 5.2 |
| Redline on ink-950 | 6.15 | 6.2 |
| Mint on ink-950 | **12.51** | 12.4 |
| SLATE button `#F3F1EC` on `#16171A` | 15.88 | 15.9 |

Worst frame-text case is Smoke on ink-900 at 4.92:1 (card labels, portrait caption), which still clears AA. Every chip and stage label clears 6:1. The only pair below 4.5:1 anywhere is the KCS monogram at 1.14:1, which is decorative and `aria-hidden`.

---

## 6. Type

Fonts loaded by both files, no preconnect:
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=JetBrains+Mono:wght@400;500&display=swap`

*Measured: the variable axis works. "CHRISTIAN" at 800 / 100px is 391px wide at `font-stretch: 62%`, 585px at 100% and 724px at 125%. The Archivo face registers as `weight 100 900, stretch 62% 125%`.* The same probe will be the Phase 2 check.

| Stack | Reference value | Where |
|---|---|---|
| Sans | `'Archivo', 'Helvetica Neue', Arial, sans-serif` | Root |
| Sans, short | `'Archivo', Arial, sans-serif` | Cursor flag only |
| Mono | `'JetBrains Mono', ui-monospace, Menlo, monospace` | 175 uses |
| Serif | `'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif` | Lumin verse only. System fonts, nothing loaded. |

No root `line-height` is set. Many elements depend on `normal` (nav links measure 16px tall at 15px, mono labels 16px at 12px).

### 6.1 Every `clamp()`

| Property | Value | Where |
|---|---|---|
| font-size | `clamp(52px, 11.2vw, 164px)` | Hero h1. *161.28px at 1440; reaches 164 at 1465 and wider.* |
| font-size | `clamp(44px, 7.4vw, 108px)` | Work and Principles h2 |
| font-size | `clamp(40px, 5.4vw, 80px)` | About h2 |
| font-size | `clamp(44px, 8vw, 116px)` | Contact h2 |
| font-size | `clamp(48px, 5.6vw, 80px)` | SLATE h3 |
| font-size | `clamp(28px, 3.3vw, 46px)` | Hero statement |
| font-size | `clamp(22px, 3vw, 40px)` | Email link |
| font-size | `clamp(96px, 12vw, 180px)` | KCS monogram |
| padding / inset | `clamp(20px, 4.5vw, 64px)` | Page gutter (nav, hero, guides, 4 containers, footer) |
| padding | `clamp(80px, 9vw, 128px)` | Section top and bottom |
| padding | `clamp(64px, 7vw, 96px)` | Contact bottom |
| padding | `clamp(40px, 6vw, 88px)` | Hero top |
| padding | `clamp(56px, 7vw, 96px)` | Hero bottom |
| padding | `clamp(28px, 3.4vw, 48px)` | SLATE info column |
| margin | `clamp(36px, 5vw, 72px)` | h1 top |
| gap | `clamp(18px, 2.6vw, 40px)` | Nav links |

The design-system file has no `clamp()`.

### 6.2 Every font size

Homepage frame text:

| px | Used for |
|---|---|
| 10 | Nav index numbers (mono) |
| 10.5 | Stage chips (mono, +0.08em, caps) |
| 11 | Status line, fact labels, `dt`, chip-group labels, frame label, spec tag, live pill, portrait caption (all mono) |
| 11.5 | Card stack line (mono, +0.04em, not caps), footer (mono, +0.06em, caps) |
| 12 | Section labels, hero meta, card index row, P/0x, contact line, education date (mono) |
| 13 | Cursor flag name (Archivo 600) |
| 14 | Nav Résumé button, tool chips |
| 15 | `[KCS]` mark (mono 500), nav links, `dd`, medium buttons, text links, degree line |
| 16 | Fact values, body paragraphs, hero buttons |
| 17 | About body (/ 1.65) |
| 18 | Hero paragraph (/ 1.6), section intros (/ 1.55) |
| 20 | "Weber State University" (600, −0.01em) |
| 22 | Body L: SLATE lede (/ 1.35), About lede (/ 1.45) |
| 24 | Principle title (600 / 1.15 / −0.02em) |
| 26 | Marquee (expanded 600, −0.01em, caps) |
| 40 | Card title (expanded 800 / 0.95 / −0.035em) |

Annotation-only sizes: 9.5 (mini tags), 10 (Lumin note), 11 (spec tag).

Sizes used inside the mock-ups: 7.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 14, 15, 16, 20, 23, 24, 28, 30, 32, 34. Of these, 7.5, 9, 12.5, 23, 28, 30, 32 and 34 appear nowhere else on the homepage.

Design-system sizes not on the homepage: 13.5, 21, 46, 56, 64, 80, 108, 164, 180.

### 6.3 Other type values

| Property | Unique values |
|---|---|
| font-weight | 400 (default), 500, 600, 700, 800. 700 appears only in mock-ups and the "Aa" swatches. |
| font-stretch | 125% (display), 100% (reset inside annotations that sit in the h1) |
| letter-spacing | −0.06, −0.05, −0.045, −0.04, −0.035, −0.03, −0.025, −0.02, −0.01, 0, 0.04, 0.06, 0.08 em |
| line-height | 0.84, 0.86, 0.88, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.35, 1.4, 1.45, 1.5, 1.55, 1.6, 1.65 |
| text-wrap | `balance` on the statement and Contact h2; `pretty` on 16 homepage paragraphs and the design-system intro |
| max-width in `ch` | 48ch (hero paragraph), 30ch (SLATE lede), 34ch and 64ch (type specimens) |

---

## 7. Radius, shadow, gradient

**Radius.** The prompt's five tokens cover 4, 10, 20, 24 and 999. The frame also uses:

| px | Used for |
|---|---|
| 3 | Mini spec tags |
| 6 | Balance hit box |
| `6px 6px 6px 2px` | Cursor flag |
| 8 | Focus ring |
| 14 | Frame-label specimen artboard |
| 16 | Annotation-kit stages, lift specimen |
| 18 | Hit box around the phone button |
| 38 / 46 | Phone screen / bezel |
| 50% | Status dots |

Mock-ups add 2, 5, 12, 22.

**Shadow.**

| Value | Used for |
|---|---|
| `0 40px 80px -30px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.09)` | SLATE phones. Matches the prompt's `--lift`. |
| `0 40px 80px -30px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.09)` | Lumin phone |
| `0 40px 80px -30px rgba(40,60,0,0.55), 0 0 0 1px rgba(19,20,17,0.08)` | FitFuel window |
| `0 40px 80px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(232,236,248,0.1)` | Budget window |
| `0 40px 80px -30px rgba(40,30,90,0.4), 0 0 0 1px rgba(27,26,34,0.08)` | Task window |
| `0 24px 40px -18px rgba(0,0,0,0.95), inset 0 0 0 1px rgba(255,255,255,0.09)` | Lift specimen (`ds:L199`) |
| `0 24px 40px -18px rgba(0,0,0,0.95)` | Frame-label specimen artboard (`ds:L290`) |
| `0 0 0 4px #121417, 0 0 0 6px #EDEBE5` | Static focus specimen (`ds:L233`) |
| `inset 0 -1px 0 rgba(237,235,229,0.1)` | Ink swatches |
| Mock-up only | `0 0 0 1px rgba(22,23,26,0.06)`, `0 2px 6px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.08)`, `0 6px 16px -8px rgba(91,75,255,0.45)`, `inset 0 -2px 0 #131411`, `inset 0 0 0 1px rgba(241,237,228,0.06)`, `0 0 10px 2px rgba(233,201,139,0.45)` |

**Gradient.**

| Value | Used for |
|---|---|
| `radial-gradient(rgba(237,235,229,0.1) 1px, transparent 1.3px)` at 20px | SLATE stage, ink-925 swatch, four kit stages |
| `radial-gradient(rgba(237,235,229,0.08) 1px, transparent 1.3px)` at 20px | Portrait |
| `radial-gradient(rgba(233,201,139,0.12) 1px, transparent 1.3px)` at 20px | Lumin stage |
| `linear-gradient(R, R) center / 1px 100% no-repeat` | Vertical dimension line |
| `linear-gradient(R, R) center / 100% 1px no-repeat` | Horizontal dimension line |
| Both of the above, layered | 13px crosshair |

---

## 8. Hover, focus and motion

### 8.1 The homepage `<style>` block, verbatim

```css
body{margin:0;background:#0B0C0E}
html{scroll-behavior:smooth}
a{color:#EDEBE5}
a:hover{color:#FFFFFF}
.rl a:focus-visible{outline:2px solid #EDEBE5;outline-offset:4px;border-radius:8px}
.rl-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.rl-btn{transition:transform .24s cubic-bezier(.2,.7,.1,1),background-color .24s,color .24s,border-color .24s}
.rl-btn:hover{transform:translateY(-2px)}
.rl-btn-primary:hover{background:#EDEBE5 !important;color:#0B0C0E !important}
.rl-btn-ghost:hover{border-color:#EDEBE5 !important;color:#FFFFFF !important}
.rl-navlink{transition:color .24s}
.rl-navlink:hover{color:#EDEBE5 !important}
.rl-textlink{transition:color .24s,border-color .24s}
.rl-textlink:hover{color:#FFFFFF !important;border-color:#EDEBE5 !important}
.rl-card{transition:border-color .4s}
.rl-card:hover{border-color:rgba(237,235,229,.26) !important}
.rl-lift{transition:transform .6s cubic-bezier(.2,.7,.1,1)}
.rl-card:hover .rl-lift{transform:translateY(-8px)}
.rl-marquee{animation:rl-marq 52s linear infinite}
@keyframes rl-marq{to{transform:translateX(-50%)}}
.rl-pulse{animation:rl-pulse 2.4s ease-out infinite}
@keyframes rl-pulse{0%{box-shadow:0 0 0 0 rgba(94,230,176,.55)}100%{box-shadow:0 0 0 9px rgba(94,230,176,0)}}
@media (prefers-reduced-motion: reduce){.rl-marquee,.rl-pulse{animation:none}.rl-btn,.rl-lift,.rl-card{transition:none}}
@media (max-width: 760px){.rl-annot{display:none !important}}
```

### 8.2 What each element actually does

Inline styles beat the stylesheet unless the rule uses `!important`, so several rules above never take effect.

| Element | Class | Count | On hover |
|---|---|---|---|
| `[KCS]` mark | none | 1 | Nothing. `a:hover` loses to the inline colour. |
| Nav links, "Back to top" | `rl-navlink` | 5 | Ash → bone over .24s. The index number stays Smoke. |
| Primary buttons | `rl-btn rl-btn-primary` | 3 | Background → bone, text → ink, rises 2px |
| Ghost buttons | `rl-btn rl-btn-ghost` | 4 | Border → bone, text → white, rises 2px |
| Text links | `rl-textlink` | 5 | Text → white, bottom border → bone |
| Email link | `rl-textlink` | (one of the 5) | Text → white. **Its 2px Redline underline turns bone.** |
| Project cards | `rl-card` | 5 | Border → bone 26% over .4s |
| Previews | `rl-lift` | 6 | Rise 8px over .6s when the parent card is hovered |

Timing details that are easy to lose:

- Only `transform` uses `cubic-bezier(.2,.7,.1,1)`. Colour, background and border transitions use the default `ease`.
- The card border runs at `.4s`. That is a third duration, between the prompt's `--dur-fast` (240ms) and `--dur-slow` (600ms). I will add `--dur-mid: 400ms`.
- Reduced motion stops the marquee and both pulses, and removes transitions on buttons, lifts and cards. It does not remove the nav-link and text-link colour fades, and the 2px and 8px displacements still happen, just instantly.
- `scroll-behavior: smooth` is not gated by reduced motion.

Animations: marquee `translateX(-50%)` over 52s linear, looping across two identical groups of nine words. Pulse is a mint ring from 0 to 9px over 2.4s ease-out, on the nav dot (7px) and the live-pill dot (6px). The "Live" pill on the design-system sheet has no pulse.

### 8.3 Porting traps

These are places where moving inline styles into CSS Modules would silently change the result.

1. **Specificity flips.** Once colours live in classes, `a:hover` (0,1,1) beats `.logo` (0,1,0) and the `[KCS]` mark would start turning white on hover. The global `a` rules will be written with `:where()` so they keep losing, as they do in the reference.
2. **Focus radius.** The same flip would make `border-radius: 8px` override the 999px pills on focus and reshape the button. In the reference, pills keep their shape and only un-rounded links get the 8px radius. Same `:where()` treatment.
3. **No global `box-sizing: border-box`.** The reference is content-box by default and sets border-box element by element. A blanket reset shifts text links (44 + 1px border, *measured 45*), the Task Manager avatars (24 + 2×2 border), the radius specimens (64 + 2×1.5) and the kit stages (172 + 2).
4. **No global `line-height`.** See section 6.
5. **No margin resets needed.** Every heading, paragraph, figure and list sets its own margin inline. `body{margin:0}` is the whole reset.
6. **CSS minification.** Confirmed in Phase 2. Vite 8's default minifier (Lightning CSS) and esbuild both rewrite `rgba()` as 8-digit hex, which rounds each alpha to the nearest 1/255: 0.018 becomes 0.0196, 0.045 becomes 0.0431, 0.1 becomes 0.102. CSS minification is therefore off (`build.cssMinify: false`). Chrome rounds legacy `rgba()` alphas the same way internally (it reports both forms as `0.02`), so the rewrite would not change Chrome's pixels; turning it off keeps the shipped values exact in every browser.
7. **Whitespace between inline elements.** JSX drops newlines that HTML keeps. The places where a space matters ("people `<span>`trust.", "trust — `<span>`then", "`]` / Design system") will be explicit.
8. **Split text nodes.** Found in Phase 4. JSX text next to an expression (`</span> {value}`) becomes two text nodes where the reference has one. The boxes come out identical, but the first glyph after the split is antialiased differently. Keep each run of text in a single string expression.

---

## 9. Component variants found in the reference

The prompt names each component once. The reference uses most of them in more than one form.

**Button**

| Where | Variant | min-height | Padding | Font | Gap | Icon |
|---|---|---|---|---|---|---|
| Nav "Résumé" | ghost | 44 | 0 18 | 14 / 500 | 8 | download 15, stroke 2. Border bone **20%**. |
| Hero "See selected work" | primary | 52 | 0 24 | 16 / 600 | 10 | arrow-down 16, stroke 2.2 |
| Hero "Get in touch" | ghost | 52 | 0 24 | 16 / 500 | 10 | — |
| "Visit withslate.co" | primary | 48 | 0 20 | 15 / 600 | 10 | arrow-up-right 15, stroke 2.2 |
| LinkedIn, GitHub | ghost | 48 | 0 20 | 15 / 500 | 8 | arrow-up-right 14, stroke 2 |
| "Download résumé" | primary | 48 | 0 20 | 15 / 600 | 8 | download 15, stroke 2.2 |
| Sheet: primary ×3 | primary | 48 | 0 20 | 15 / 600 | 8 | arrow-down 14, stroke 2.2. `<button>`, `border: 0`. |
| Sheet: ghost ×2 | ghost | 48 | 0 20 | 15 / 500 | — | `<button>`, not `inline-flex` |

So: three sizes, a gap prop, an `as` prop for `<a>` or `<button>`, and a forced-state prop for the hover and focus specimens.

**SpecTag**

| Form | Font | Padding | Radius | Other | Instances |
|---|---|---|---|---|---|
| Default | 11 / 1.2, 500, +0.06em, caps | 4px 7px | 4 | `nowrap` | Cap 0.70em · Archivo Expanded 800 · −4.5% · 96 · s-9 · sheet tags |
| Mini | 9.5 / 1.2, 500 | 2px 4px or 2px 5px | 3 | not caps, no tracking | 20 · 34 / 700 / −3% · Hit 48 · AAA 15.9:1 · HIT 44 |
| Note | 10 / 1.35, 500, +0.04em | 5px 8px | 4 | two lines, can wrap | Lumin: "No streaks, no counts / — by design" |

**Dimension**

| Instance | Orientation | Geometry |
|---|---|---|
| Cap height (`home:L86`) | vertical | `left: 100%; top: 0.07em; height: 0.69em; margin-left: 0.14em`. 9px wide, tag after the line, gap 10. |
| Name width (`home:L87`) | horizontal | `left: 0; right: 0.12em; top: 100%; margin-top: 14px`. 9px tall, tag centred. |
| 96 · s-9 (`home:L92`) | vertical | `right: 0; top: -96px; height: 96px`. Tag before the line. |
| Phone padding (`home:L186`) | horizontal | `left: 0; top: 188px; width: 20px`. Mini tag above, `bottom: 12px`. |
| Sheet h1 (`ds:L25`) | horizontal | `right: 0.1em; margin-top: 18px` |
| Sheet layout grid (`ds:L208`) | horizontal | `width: 18px`, no tag |

**HitBox**

| Instance | Inset | Radius | Tag position |
|---|---|---|---|
| Balance (`home:L196`) | `left: -6px; right: 22px; top: 14px; bottom: -6px` | 6 | `right: -1px; bottom: -10px` |
| Phone button (`home:L219`) | `inset: -5px` | 18 | `left: 12px; top: -9px` |
| Sheet specimen (`ds:L263`) | `inset: -6px` | 999 | `left: 10px; top: -15px`, a sibling rather than a child |

**Crosshair.** 13×13 CSS mark at `top: -7px; left: -7px` on rules (4 principles, 3 on the sheet) and at 20px insets on the portrait corners (4). The marquee separator is a different thing: a 14px SVG, path `M7 0v14M0 7h14`, stroke 1.5.

**CursorFlag.** 24px SVG, path `M4 2.5l15.5 8.2-6.9 1.6-3.3 6.4L4 2.5z`, Redline fill, ink stroke 1.2. Name tag `margin-top: 18px`, 13px / 1, 600, padding `6px 9px`. Hero position `left: 100%; top: 0.46em; margin-left: 0.1em`.

**FrameLabel.** Homepage: mono 11px, +0.04em, gap 10, Ash, Redline `◆`, Smoke size. Sheet specimen: 10.5px, gap 8, no tracking.

**StageChip.** Mono 10.5px, +0.08em, caps, padding `6px 10px`, pill. Four colourways:

| Stage | Offset | Background | Text |
|---|---|---|---|
| SLATE | 18px | bone 8% | Ash |
| FitFuel, Task Manager | 16px, `z-index: 2` | ink 88% | Bone |
| Budget Tracker | 16px, `z-index: 2` | `rgba(232,236,248,0.12)` | `#E8ECF8` |
| Lumin | 16px, `z-index: 2` | bone 10% | Bone |

**StatusPill.** Mono 11px, +0.08em, caps, mint, border mint 32%, padding `6px 12px`, 6px dot. Pulses on the homepage, static on the sheet.

**PhoneFrame.**

| Instance | Size | Shadow α | Screen padding | Screen `overflow` |
|---|---|---|---|---|
| SLATE True cost | 276×580 | 0.85 | `28px 20px 20px` | hidden, and `position: relative` |
| SLATE Cashback | 276×580 | 0.85 | `28px 20px 16px` | hidden |
| Lumin | 264×560 | 0.9 | `28px 18px 14px` | not set |

All three: 8px bezel `#050506`, radius 46 outside and 38 inside.

---

## 10. Measured behaviour of the reference

| Check | Result |
|---|---|
| Horizontal scroll, homepage | None at 1440, 1280, 1024, 768, 761, 760, 390 |
| Horizontal scroll, design system | 1440px wide at every viewport, as expected for a fixed canvas |
| Annotations | Visible at 761, `display: none` at 760. None overflows the viewport at any tested width. |
| Column guides | Visible at every width, including 390 (columns are 7.16px wide there) |
| Hero h1 at 390 | "CHRISTIAN" is 355.7px in a 350px column, so it runs 5.7px into the right gutter. Still inside the viewport. |
| Nav wrap | 1 row at 1440 to 1024, 2 rows at 768, 3 rows at 390 |
| Featured card | Side by side at 1280 and up. Stage drops below the info at 1024. Phones stack at 390. |
| Lumin note | 178px wide on one line at 1440. **Squeezed to 144px and three lines at 1280.** See Q4. |
| Design-system grids at 1440 | Columns measure 410.66 (R/0x), 416 (colour, structure), 193 (buttons), 391.33 (labels), 202.66 (kit), 306 (motion) |

---

## 11. Where the prompt and the reference disagree

The reference wins in each case unless noted.

| # | Prompt says | Reference has | What I will do |
|---|---|---|---|
| D1 | Files are in `design-reference/` | `portfolio-build-handoff/design-reference/` | Move to the repo root in Phase 2 |
| D2 | Résumé links to `/resume.pdf` | `https://christian-simpore.netlify.app/resume.pdf` (×2) | Use `/resume.pdf`. Same file on the live domain, and it also works on preview deploys. **Prompt wins here.** |
| D3 | `public/resume.pdf` is a TODO placeholder | A real PDF is already in the repo | Keep the real one (decision 2) |
| D4 | Column guides are part of the annotation layer and hide at ≤760 | No `rl-annot` class; visible at every width | Follow the reference (decision 3) |
| D5 | Marquee: second copy is `aria-hidden` | The whole marquee is `aria-hidden` | Whole marquee hidden. The same words appear as chips in About. |
| D6 | Ghost border is `--line-control` (22%) | Nav Résumé uses 20% | Add a token for 20% |
| D7 | Stage chips on 02–05 | SLATE's stage also has "Shipped · iOS", at an 18px offset, in a fourth colourway | Build all five |
| D8 | Phone frames are 276×580 with `--lift` | Lumin's is 264×560 with shadow α 0.9 | `PhoneFrame` takes size and shadow |
| D9 | `/system` sits "inside the same 1440 container" | Page padding is 72px, not the 64px gutter | Same 1440 max-width, 72px padding at 1440, scaling down below |
| D10 | Six-column rows become `minmax(min(200px,100%),1fr)` | The buttons row sits inside a padded card and its columns are 193px at 1440 | A 200px minimum would give five columns at 1440. Use 190px for that row; 200px is fine for the kit row. |
| D11 | Mono stack includes `SFMono-Regular` | It does not | Use the reference stack |
| D12 | Title "…— UI/UX Designer & Front-end Engineer" | "Christian Simpore — UI/UX Designer" | Use the prompt's. It is a deliberate meta spec and not visible in the design. **Prompt wins here.** `/system` keeps "Redline — Design system". |
| D13 | Portrait caption "[ Portrait ] · 4 : 5" | Two spans pushed to opposite corners, no dot | As in the reference |
| D14 | "Back to top ↑", "GitHub ↗" | Arrows are SVG icons, not glyphs | SVG |
| D15 | Every link is at least 44px | Logo 20px, nav links 16px, email 40px below ~980px wide | Invisible hit-area expansion (decision 4) |
| D16 | Two durations, 240 and 600ms | Card border uses 400ms | Add `--dur-mid` |
| D17 | Under reduced motion "transitions turn off" | Only buttons, lifts and cards. Link colour fades stay. | Port the reference rule exactly |
| D18 | Focus rule covers `a` and `button` | `a` only (the homepage has no buttons) | Prompt's rule. It is a superset and `/system` needs it. |
| D19 | Hit box described once | Homepage uses `inset: -5px`; the sheet draws and captions `-6px` | Both, via props |
| D20 | — | Tag reads "Cap 0.70em"; the line it labels is `0.69em` tall | Copy both as they are |
| D21 | — | Sheet prints "12.4:1" for mint; computed is 12.51 | Copy is final, so 12.4 stays. Flagged. |
| D22 | — | Sheet's statement sample ends "then I build them."; the homepage says "…in code." | Each file's copy verbatim |

---

## 12. Open questions

Nothing here blocks Phase 2. Each has the default I will use.

| # | Question | Default |
|---|---|---|
| Q1 | What does `SHOW_ANNOTATIONS = false` hide? | The eight `rl-annot` elements plus the column guides. Crosshairs and frame labels stay: frame labels take up layout space, and crosshairs mark rules and corners. |
| Q2 | Should the `REST` specimens on `/system` react to a real hover? The reference page has no hover CSS at all. | Yes. They are real buttons, so they behave like buttons. The HOVER and FOCUS specimens are pinned. |
| Q3 | `/system` jumps from h1 to h3 (R/01–R/03), and (E) Motion has no heading. | Leave as in the reference. I can make the R/0x titles `h2` with identical styling if you want a clean outline. |
| Q4 | The Lumin note is squeezed into three lines and touches the card edge between about 1257 and 1430px wide, which includes 1280 and 1366 laptops. | Port as is. Worth a design fix later. |
| Q5 | The email link's Redline underline turns bone on hover, because it shares the text-link class. | Port as is. |
| Q6 | The footer line "Designed & built in the Redline system" becomes a link to `/system`. The reference has no hover state for it. | Smoke → bone on hover, same as "Back to top". No underline. |
| Q7 | Old URLs `/projects`, `/about` and `/contact` would render a blank page. | Redirect any unknown path to `/`. |
| Q8 | `og:url` and `og:image` need an absolute domain. | `https://christian-simpore.netlify.app`, taken from the reference's résumé links. |
| Q9 | A favicon cannot load JetBrains Mono. | Outline the five glyphs from JetBrains Mono (open licence) into paths. The favicon's Redline is a literal, so it will not follow `ACCENT`. |
| Q10 | `/system` below 1440: the prompt covers the 3- and 6-column grids. The 2-column title block, the 4-column motion row, the section headers and the header and footer strips are not covered. | Title block stacks below about 900px. Motion row uses `minmax(min(240px,100%),1fr)`. Headers and strips get `flex-wrap`. **Two of these changed in Phase 7: the title block stacks below 1440, and the motion minimum is 250px. See section 18.** |
| Q11 | Type specimens need a `clamp()` that still lands on the exact reference size at 1440. The homepage clamps cannot be reused: `11.2vw` gives 161.28px where the sheet shows 164. | New clamps whose middle term is the reference size ÷ 14.4, for example `clamp(52px, 11.39vw, 164px)`. |
| Q12 | `scroll-behavior: smooth` ignores reduced motion. | Port as is. One line to gate it if you want. |
| Q13 | The Lumin verse uses a system serif stack. It will be Iowan Old Style on Apple devices, Palatino on Windows and Georgia elsewhere. | Port as is. |
| Q14 | `text-wrap: balance` and `pretty` are not supported everywhere, so line breaks can differ in Firefox and older Safari. | Port as is. |
| Q15 | Commits. | None unless you ask. Say so if you want one per phase. |

**Two Lighthouse risks to check in Phase 8, not now.** The audit may test contrast on the decorative KCS monogram even though it is `aria-hidden`. And `display=swap` on a 161px headline can cause layout shift when the expanded face replaces the fallback.

---

## 13. Phase 2 result

Done on branch `redline-rebuild`: reference files moved, CRA app removed, Vite 8 + React 19 + TypeScript 7 scaffolded with both routes, `tokens.css`, `base.css`, fonts, meta tags, `netlify.toml` and the favicon.

Checked against the production build in headless Chrome, with the reference file open in the same browser:

| Check | Reference | Build |
|---|---|---|
| Archivo face | weight 100–900, stretch 62%–125% | same |
| "CHRISTIAN" at 800 / 100px, stretch 62% / 100% / 125% | 391.3 / 585.3 / 724.5 | 391.3 / 585.3 / 724.5 |
| Hero h1 font-size at 1440 | 161.28px | 161.28px |
| "Christian" / "Simpore" width at 1440 | 1103.22 / 975.14 | 1103.22 / 975.14 |
| Same at 390 | 355.7 / 314.41 | 355.7 / 314.41 |
| "Redline." width on the sheet | 1017.92 | 1017.92 |

Also confirmed: tokens reach the browser exactly as written; the root is content-box with `line-height: normal`; `/system` loads directly; `/projects` redirects to `/`; the skip link is the first Tab stop, appears on focus with the bone ring and keeps its pill shape; no console output on any route; no horizontal scroll at 1440 or 390.

The two pages are placeholders that render their h1 only. Sections arrive in phases 4 to 7.

---

## 14. Phase 3 result

Built: the annotation kit (`SpecTag`, `Dimension`, `HitBox`, `Crosshair`, `CursorFlag`, `ColumnGuides`, `FrameLabel`), the UI components (`Button`, `TextLink`, `SectionLabel`, `Chip`, `StatusPill` with `StatusDot`, `StageChip`, the four shared icons) and `PhoneFrame`. The compare tooling from Phase 8 was brought forward so each later phase can be diffed as it lands: `npm run compare` (pixels) and `npm run compare:dom` (structure and computed styles).

Section (D) Components of `/system` was built now, ahead of Phase 7, because it uses nearly every primitive and gives them a reference to be checked against.

| Check | Result |
|---|---|
| (D) Components, structural diff | 105 element pairs, same structure, every box within 0.05px |
| (D) Components, pixel diff | 0 of 924,048 pixels mismatched |
| 24 homepage variants, each diffed against its reference element | All match in size, type, colour, radius, border, shadow and transition |
| Hover end state, 5 link and button types, motion on and reduced | Same as the reference |
| Focus ring | 2px bone, 4px offset. Pills keep 999px; text links get 8px. Same as the reference. |
| Email link clickable height | 44px at 390 and 768 (reference: 40px). Box unchanged at 40px. Identical at 1440. |
| `SHOW_ANNOTATIONS = false` | Layer marks and column guides gone, nothing else moves, `/system` specimens unaffected |
| `/system` specimens | REST buttons react to hover; HOVER and FOCUS are pinned; all five are `<button type="button">` |
| Console | Clean |

The homepage variants were checked in a temporary harness page that has since been deleted. They are diffed again in place in phases 4 to 6.

**Differences from the reference that are intentional.** The structural diff reports these on section (D); none changes a pixel.

| Where | Difference | Why |
|---|---|---|
| Section header row | `flex-wrap: wrap` | Fluid below 1440 |
| Specimen buttons | Have hover transitions; ghost buttons are `inline-flex` | They are the real `Button`, per the rule not to fork components |
| Text-link specimen | `target="_blank" rel="noopener"`, colour and border transitions | External link rule; real `TextLink` |
| Spec tags "96 · S-9" and "W 1312" | `text-transform: uppercase`, `white-space: nowrap` | One default `SpecTag`. The text is already caps and fits on one line. |
| Crosshairs, cursor SVG | Extra `aria-hidden="true"` | Harmless inside a hidden stage |

**Additions to the planned file tree**

| Path | Why |
|---|---|
| `src/components/system/` | The sheet's sections, parallel to `components/home/` |
| `src/content/system.ts` | Sheet copy, kept apart from the homepage copy |
| `src/components/ui/icons.tsx` | The four stroke icons the frame reuses |
| `src/components/annotations/layer.ts` | The one place that decides whether an annotation renders |
| `src/lib/cx.ts`, `src/hooks/usePageMeta.ts` | Small shared helpers |
| `scripts/` | The compare scripts |

**State of `/system` until Phase 7.** It shows section (D) only and has no h1 yet.

---

## 15. Phase 4 result

Built: `layout/Container`, `layout/Nav`, `home/Hero` (column guides, meta row, the two-line name with its four annotations, statement, intro, actions, facts) and `home/Marquee`. Their copy is in `content/site.ts`. A third check script was added, `npm run check:interactions`.

| Check | Result |
|---|---|
| Pixel diff, nav + hero + marquee, at 1440, 1280, 1024, 768, 761, 760 and 390 wide | 0 mismatched pixels at every width |
| Structural diff, same three regions, same seven widths | 143 element pairs each time, same structure, every box within 0.05px |
| Annotations | Visible at 761, hidden at 760, as in the reference. Column guides visible at every width. |
| Hover, 8 links, motion on and reduced | Same end states as the reference. The `[KCS]` mark does not change. |
| Marquee | 52s linear, moving, seamless loop; still under reduced motion |
| Status pulse | 2.4s ease-out; off under reduced motion |
| Keyboard | Skip link first, then reading order through 9 controls; bone ring on each; skip link lands on `#main` |
| Hit targets at 1440 and 390 | All 44px or more. The mark (20px) and nav links (16px) are enlarged invisibly. |
| `SHOW_ANNOTATIONS = false` | 4 marks and 12 guide columns gone; every section box identical at 1440 and 390 |
| Horizontal scroll, console | None; clean |

**Differences from the reference that are intentional**

| Where | Difference | Why |
|---|---|---|
| `[KCS]` mark and the four nav links | `position: relative` | Anchors the invisible hit-area layer (decision 4) |
| Résumé button | `href="/resume.pdf"` | D2 |
| Cursor-flag name | Font stack includes `"Helvetica Neue"` | Inherits the root stack; the rendered font is Archivo either way |

**Limit to know about.** Below about 370px wide the four nav links wrap onto two rows 18px apart. Two 44px targets cannot fit in that space, so their hit areas overlap and each link gets less than 44px. Fixing it needs more vertical spacing in the phone nav, which is a design change.

**State of the homepage until Phase 6.** It ends after the marquee. The nav and hero links to `#work`, `#principles`, `#about` and `#contact` have no targets yet.

---

## 16. Phase 5 result

Built: `home/Work`, `home/FeaturedProject`, `home/ProjectCard`, and the six previews (`SlateTrueCost`, `SlateCashback`, `FitFuelPreview`, `BudgetPreview`, `TaskBoardPreview`, `LuminPreview`). Work copy and the typed project data are in `content/site.ts`.

| Check | Result |
|---|---|
| Pixel diff, top of page through the end of Work, at 1440, 1280, 1024, 768, 761, 760 and 390 | 0 mismatched pixels at every width |
| Pixel diff, Work section alone, at 1366 and 320 | 0 mismatched pixels |
| Structural diff, Work section, at 1440, 1366, 1280, 1024, 768, 761, 760, 390 and 320 | 445 element pairs each time, same structure, every box within 0.05px |
| Hover, 13 links, motion on and reduced | Same end states as the reference |
| Card hover, all 5 cards | Border to bone 26%; every preview rises 8px, as in the reference |
| Status pulse on the "Live on the App Store" pill | 2.4s ease-out; off under reduced motion |
| Keyboard | Reading order through 14 controls, bone ring on each |
| Hit targets at 1440 and 390 | All 13 at least 44px |
| `SHOW_ANNOTATIONS = false` | All 8 marks gone; every section, card, stage, preview and heading box identical at 1440 and 390 |
| Hygiene | No colour literal outside `tokens.css`, `config.ts` and `components/previews/` |
| TypeScript, console, horizontal scroll | Zero errors, clean, none |

The Lumin note behaves exactly as in the reference, including the squeeze onto three lines between about 1257 and 1430px wide (Q4). The 1366 run above covers that range.

**Differences from the reference that are intentional.** Four elements, none changes a pixel: the three marks inside the True cost phone carry their own `aria-hidden` (their parent already hides them), and the "20" tag has `white-space: nowrap`.

**How the previews are organised**

| Choice | Detail |
|---|---|
| Mock-up text | Lives in each preview component, not in `content/site.ts`. The mock-ups are drawings, hidden from assistive tech. What a screen reader hears is each project's `caption`, which is in `site.ts`. |
| Palettes | Each preview's CSS module holds its own project colours as literals. The stage background and, for Budget Tracker, the chip colours are exported from the preview so `Work` can apply them. |
| Shared pieces | `slate.module.css` serves both SLATE screens. `window.module.css` is the 600×400 app window the three web previews compose. `home/card.module.css` is the card shell the featured card and the grid cards compose. |
| Inline styles | Four, all chart geometry driven by data: the FitFuel macro bars, the Budget chart bars and the Budget category bars. Everything else is in CSS Modules. |
| Charts | Plain elements with fixed sizes. The FitFuel ring is an SVG circle with `stroke-dasharray="242 314"`. No chart library. |

**Additions to the planned file tree:** `home/SectionHeading` (the h2 with its intro, used again by Principles), and the three shared CSS modules above.

**Not done, worth a decision.** Three links on the page are named just "GitHub". Their purpose is clear from the card around them, which satisfies WCAG, but in a screen reader's list of links they are indistinguishable. An `aria-label` such as "FitFuel on GitHub" would fix that with no visual change. It is added copy, so it is left for you to approve.

---

## 17. Phase 6 result: the homepage is complete

Built: `home/Principles`, `home/About`, `home/Contact` and `layout/Footer`. Their copy is in `content/site.ts`, which now holds every homepage section in page order.

| Check | Result |
|---|---|
| Full-page pixel diff at 1440 (`npm run compare`, gated) | 0 of 9,593,280 pixels mismatched. Height 6662px, same as the reference. |
| Full-page pixel diff at 390 | 0 of 4,406,220 pixels mismatched. Height 11298px, same as the reference. |
| Full-page pixel diff at 1920, 1366, 1280, 1024, 768, 761, 760 and 320 | 0 mismatched pixels at every width |
| Structural diff of the four new regions at 1440, 1280, 1024, 768 and 390 | 127 element pairs each time, same structure, every box within 0.05px |
| Hover, all 18 links the reference has, motion on and reduced | Same end states as the reference |
| Keyboard | Skip link first, then reading order through 20 controls; bone ring on each; each scrolled into view |
| Hit targets at 1440 and 390 | All 19 at least 44px |
| In-page links | `#top`, `#work`, `#principles`, `#about`, `#contact` and `#main` all resolve |
| External links | All open in a new tab with `rel="noopener"` |
| Footer credit | Smoke at rest, Bone on hover; opens `/system` at the top of the page; Back returns to the homepage |
| Unknown paths | Redirect to `/` |
| Outline | One h1, no skipped levels, 14 headings. One `header`, `nav`, `main` and `footer`. |
| Accessibility tree | Identical to the reference's, plus the skip link, the `main` landmark and the footer link |
| Horizontal scroll, console, TypeScript | None at any width; clean; zero errors |

**Differences from the reference that are intentional**

| Where | Difference | Why |
|---|---|---|
| Footer credit line | `<a href="/system">` instead of `<span>`, with a colour transition and `position: relative` | The prompt asks for this line to link to `/system`. Same Smoke at rest, so the footer looks unchanged. |
| Email link | `position: relative` | Anchors the invisible hit-area layer (decision 4) |
| "Download résumé" | `href="/resume.pdf"` | D2 |
| Multi-line headings | A space between the lines of the h1 and the two-line h2s | See below |

**Heading lines.** Each line of a display heading is a block-level span. The reference puts a space between the two lines of the h1 but not between the lines of "Selected / work." or "A designer / who ships.", so outside Chromium those two can be read out as "Selectedwork." and "A designerwho ships.". The build puts a space between the lines of all three. A space between two blocks takes up no room, so nothing moves, and the full-page diff is still 0.

**Portrait.** Still the placeholder frame, with a `TODO: portrait` note in `About.tsx` explaining how to swap in a photo.

**State of the site.** The homepage is finished. `/system` still shows only section (D) and has no h1 or link back; that is Phase 7.

---

## 18. Phase 7 result: `/system` is complete

Built: the header strip, the title block, R/01 to R/03, (A) Color, (B) Type, (C) Structure, (E) Motion and the footer strip. (D) Components was already in place from Phase 3. `content/system.ts` now holds the whole sheet in page order.

Two pieces of markup that both pages use were moved into shared components, so neither page has its own copy: `ui/Monogram` (the `[KCS]` mark, used by the homepage nav and the sheet's header) and `ui/Principle` (one rule under a hairline with a registration mark, used by the homepage's P/01 to P/04 and the sheet's R/01 to R/03, in two sizes).

| Check | Result |
|---|---|
| Full-page pixel diff at 1440 (the gated target) | 0 of 7,273,440 pixels differ, at any threshold; height 5051px, same as the reference |
| Homepage after the shared-component change | Still 0 pixels at 1440 and 390 |
| Structural diff, all nine regions | 472 element pairs, same structure, every box within 0.05px; only the differences listed below |
| Wider than 1440 (1600, 1920, 2560) | 0 pixels differ from the reference once the reference is centred the same way |
| Narrower than 1440 | No horizontal scroll and no text cut off at 16 widths from 320 to 1439 |
| `SHOW_ANNOTATIONS = false` | The dimension line under the h1 goes; page height and everything else unchanged |
| Annotation layer | The h1's dimension line shows at 761 wide and hides at 760 |
| Keyboard | Skip link, `[KCS]`, the five specimen buttons, the GitHub link, each with the bone ring |
| Hit targets at 1440 and 390 | All 7 at least 44 by 44px. The `[KCS]` mark is 41 by 16px and is enlarged invisibly. |
| Specimens | REST buttons react to a hover; HOVER and FOCUS stay pinned; all five are `<button type="button">` |
| `[KCS]` mark | Opens the homepage at the top; Back returns to the sheet |
| Accessibility tree | The reference's, plus the skip link, the home link and three landmarks (`header`, `main`, `footer`) |
| Console, TypeScript | Clean; zero errors |

`npm run check:interactions` now covers `/system` and the width checks, so all of the above except the pixel and structural diffs is re-run by one command.

### 18.1 One thing in the reference that looks like a mistake

**At 1440 the h1 covers the start of the intro paragraph.** The title block is a two-column grid, `1.4fr 1fr` with a 64px gap. "Redline." at 180px is 1018px wide, and its column is 719px. It runs 299px past the column, across the gap and 235px into the paragraph beside it. The h1 is positioned, so it paints on top: the first words of each of the four lines are hidden behind the letters.

This is how the reference file renders in Chrome with the fonts loaded. Through Phase 8 the build reproduced it exactly at 1440 and wider, which is what the prompt asks for (match the reference, do not improve it, raise it as a question).

Below 1440 the layout was always the build's to choose, and the two-column version overlaps at every width (the title is about 71% of the viewport wide at any size, and its column is always under 52%). So below 1440 the title sat on its own row with the intro under it, at up to 560px wide.

**Fixed after Phase 8.** The stacked layout was approved for every width and now applies at 1440 and wider too. Section 20 has the change and how `/system` is compared with the reference since.

### 18.2 Differences from the reference that are intentional

None of these changes a pixel at 1440.

| Where | Difference | Why |
|---|---|---|
| Page wrapper | Centred on screens wider than 1440. The reference keeps the sheet against the left edge. | Same container as the homepage (D9) |
| Header and footer strips | `<header>` and `<footer>` instead of `<div>`; `flex-wrap: wrap`; row gap 8px instead of 24px | Landmarks; fluid below 1440 |
| `[KCS]` in the header strip | Wrapped in a link to `/` with the accessible name "Christian Simpore, home"; `position: relative` | Decision 5; the 44px hit layer |
| Content between the strips | Wrapped in `<main id="main">` | Landmark and skip-link target |
| Section header rows | `flex-wrap: wrap` | Fluid below 1440 |
| Spec tag "Hit 48 · AAA 15.9:1" | `white-space: nowrap` | One default `SpecTag`. It fits on one line. |
| Layout-grid columns | `color-mix(in srgb, var(--rl-accent) 12%, transparent)` instead of `rgba(255,85,51,0.12)` | Follows `ACCENT`. Renders identically. |
| Redline swatch | Its printed value comes from `ACCENT` in `config.ts` | So the card stays true if the accent changes. The two contrast ratios beside it are fixed copy and would not. |
| Section (D) | As listed in section 14 | — |

### 18.3 Below 1440

The reference is a fixed 1440 canvas, so everything here is the build's choice. Type sizes that scale use a `clamp()` whose middle term is the designed size divided by 14.4 and rounded up, so the designed size is what applies at 1440.

| Part | Behaviour |
|---|---|
| Page padding | `clamp(24px, 5vw, 72px)` top and bottom, `clamp(20px, 5vw, 72px)` at the sides |
| Header and footer strips | Wrap. At 390 the date drops to a second line. |
| h1 | `clamp(44px, 12.5vw, 180px)` |
| Title block | Stacked below 1440 (section 18.1). At 760 and below the dimension line hides, the gap closes from 64px to 32px and the intro drops from 21px to 18px. |
| R/01 to R/03, colour cards, structure cards | `repeat(auto-fit, minmax(min(360px, 100%), 1fr))`: three across from about 1270, two from about 830, then one |
| Section titles | `clamp(min(34px, 9.5vw), 4.45vw, 64px)`. The intro drops under the title when the two no longer fit side by side. |
| Type rows | The 260px label column stays down to 761; at 760 and below each specimen drops under its label |
| Type specimens | 164 → `clamp(52px, 11.39vw, 164px)`, 108 → `clamp(40px, 7.5vw, 108px)`, 80 → `clamp(36px, 5.56vw, 80px)`, 46 → `clamp(28px, 3.2vw, 46px)`. The five at 24px and under do not scale. |
| Motion cards | `repeat(auto-fit, minmax(min(250px, 100%), 1fr))`: four, three, two, one |

**Two defaults from section 12 changed, both in Q10.** The title block stacks below 1440, not below 900, for the reason in 18.1. The motion minimum is 250px, not 240px: five 240px columns fit the 1296px sheet exactly, which left an empty fifth track in the grid at 1440. Nothing visible changed.

**Left as designed in this phase.** The heading order (Q3): the sheet goes from the h1 to three h3 titles, then to h2 section titles, and (E) Motion has no heading. Lighthouse checks heading order; section 19.1 has the result. The three titles became `h2` after Phase 8 (section 20).

**A limit to know about.** Between about 761 and 830 wide the colour cards are in one column and each is about 700px wide. It follows from the 360px minimum the prompt gives for three-column rows. A 320px minimum would give two columns from about 740 wide and still exactly three at 1440.

---

## 19. Phase 8 result: verification

Every item in the prompt's definition of done passes. Nothing in `src/` had to change. `npm run verify` runs the first four rows below in one command and exits 0.

| Definition of done | Result |
|---|---|
| Visual diff, homepage at 1440 (gated, ≤ 1%) | 0.000%: 0 of 9,593,280 pixels |
| Visual diff, homepage at 390 | 0.000%: 0 of 4,406,220 pixels |
| Visual diff, `/system` at 1440 (gated, ≤ 1%) | 0.000%: 0 of 7,273,440 pixels |
| No horizontal scroll at 390, 768, 1024, 1280, 1440 | None on either page, and none at 320 |
| Annotations hidden at ≤ 760 | All 8 on the homepage and the 1 on `/system` show at 761 and hide at 760 |
| `npm run build` | Zero TypeScript errors |
| Console | Clean in the production build and under the dev server (StrictMode), on `/`, `/system` and a redirected old path |
| Lighthouse mobile, homepage | Performance 97 to 99 over three runs (needs 90), Accessibility 100, Best Practices 100, SEO 100 (need 95) |
| Lighthouse mobile, `/system` | Performance 100, Accessibility 98, Best Practices 100, SEO 100 |
| Keyboard | Skip link is the first stop and jumps to `#main`; Tab follows reading order through 20 controls on the homepage and 8 on `/system`; each shows the 2px bone ring with a 4px gap |
| Frame colours only from `tokens.css` | Yes. Outside it and the preview modules, the only colour literals are `ACCENT` in `config.ts` and the hex codes that `/system` prints as copy. One inline style: the spacing bars' widths. |
| No Tailwind, animation or chart libraries, no emoji | Three runtime dependencies: `react`, `react-dom`, `react-router-dom`. No emoji in `src/`. |

### 19.1 What Lighthouse flagged

Lighthouse 13.6, default mobile preset, against `vite preview`. That server does not compress, so Netlify should score the same or better.

| Audit | Page | Affects the score | What it is | Decision |
|---|---|---|---|---|
| Heading order | `/system` | Yes: Accessibility 98, not 100 | h1, then three h3 (R/01 to R/03), then the h2 section titles | Left as designed in Phase 8: the prompt says headings are as in the reference (Q3). Changed afterwards (section 20): the three titles are `h2` and the score is 100. |
| Layout shift | Homepage | Yes: 0.069 to 0.093, under the 0.1 "good" limit | The hero statement re-wraps when Archivo replaces the fallback font, and moves the intro and buttons under it | Left. It comes from `display=swap` in the reference's own font link. Removing it means self-hosting and preloading the fonts. |
| Render-blocking request | Both | No | The Google Fonts stylesheet | Left. The prompt specifies that link. |
| Unminified CSS, 6 KiB | Both | No | Deliberate; see `vite.config.ts` | Left |
| Unused JavaScript, about 50 KiB | Both | No | React and the router. 103 kB compressed in total. | Left |
| Visible text not in the accessible name | Both | No (weight 0) | The `[KCS]` mark is named "Christian Simpore, home", so the name does not contain "KCS". Voice-control users who say "click KCS" are not matched. | Left in Phase 8: the label is the reference's (`home:L42`). Changed afterwards (section 20) to "KCS, Christian Simpore, home", which clears it. |

The two risks noted in section 12 did not turn out to be problems: the `aria-hidden` monogram is not contrast-tested, and the layout shift stays under the limit.

Lighthouse 13 also has a fifth category, "Agentic Browsing" (about 50 on both pages, for a missing `llms.txt` and similar). It is not in the definition of done and the script does not run it.

### 19.2 Other browsers

Everything above runs in Chromium. As a one-off, both pages were also loaded in Playwright's WebKit 27.2 (Safari's engine) and Firefox 159 at 320, 390, 768, 1024, 1280 and 1440 wide.

| Check | WebKit | Firefox |
|---|---|---|
| Horizontal scroll, console | None; clean | None; clean |
| Fonts | Archivo at `font-stretch: 125%` and JetBrains Mono load | Same |
| Page height against Chromium | Identical at 11 of the 12 page-and-width pairs. The homepage at 320 is 53px taller. | 28 to 123px taller (0.4% to 1.1%). At 1440 each homepage section is 1 to 12px taller and no text block changes its line count. |
| Line breaks | Some paragraphs break at different words, with the same number of lines. WebKit's `text-wrap: pretty` evens out line lengths more than Chromium's does (Q14). | Some paragraphs break at different words (Q14) |
| Marquee, status pulse, card hover, first Tab stop and its ring, `[KCS]` link | Same as Chromium | Same as Chromium |

Screenshots read by eye: both pages in full at 390 in WebKit; parts of the homepage at 768 and 1440 in WebKit; the top of `/system` at 1440, the top of the homepage at 390 and the project cards at 1440 in Firefox. Nothing is broken or out of place. The WebKit screenshots were also pixel-compared with Chromium's at 390, 768 and 1440: 0.16% to 0.78% of pixels differ at a loose threshold, and the two heaviest regions are paragraphs that break at different words.

### 19.3 Added in this phase

| File | Change |
|---|---|
| `scripts/lighthouse.mjs`, `npm run check:lighthouse` | Runs Lighthouse on both pages and fails under the definition-of-done minimums. Lighthouse comes from `npx`, so it is not a dependency. |
| `npm run verify` | One build, then `compare`, `check:interactions` and `check:lighthouse` |
| `scripts/lib/session.mjs` | `startServer()` split out of `startSession()` so the Lighthouse script can serve the build without launching a browser |
| `netlify.toml` | `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`. Those file names are content-hashed. |

### 19.4 Open at the end of Phase 8

**Decisions.** All five have since been made; section 20 has what changed.

| # | What | Recommendation | Outcome |
|---|---|---|---|
| 1 | `/system` at 1440 and wider: the h1 covers the start of the intro (section 18.1) | Stack the title block at every width: delete the `min-width: 1440px` query in `SystemTitle.module.css`. `system-1440` would then differ from the reference from the title down. | Applied |
| 2 | `/system` heading order (19.1) | Make R/01 to R/03 `h2`. No visual change. | Applied |
| 3 | The `[KCS]` link's name does not contain "KCS" (19.1) | `aria-label="KCS, Christian Simpore, home"` on both pages | Applied |
| 4 | Three links on the homepage are all named "GitHub" | Name the project in each, for example `aria-label="GitHub, FitFuel"` | Applied |
| 5 | Site address: `https://christian-simpore.netlify.app` is used for the canonical link and the Open Graph tags (Q8) | Confirm it, or give the real domain | Confirmed |

The design limits and the to-do list that were here are in section 20.3, which is the current list.

---

## 20. After Phase 8: the five decisions, applied

Christian answered the five decisions in 19.4 on 29 November 2026. Four are code changes; the fifth confirms a value already in use. `npm run verify` exits 0 with all of them in.

| # | Decision | Change | Where |
|---|---|---|---|
| 1 | Stack the `/system` title above its intro at every width | Removed the `min-width: 1440px` media query that switched to the design's two columns. The intro keeps its 560px maximum width at every size. | `src/components/system/SystemTitle.module.css` |
| 2 | Fix the `/system` heading order | R/01 to R/03 are `h2`. `Principle` takes a `heading` prop (`h3` by default, so the homepage is unchanged). Same class, same styles. | `src/components/ui/Principle.tsx`, `src/components/system/SystemPrinciples.tsx` |
| 3 | Put "KCS" in the mark's accessible name | `nav.homeLabel` is "KCS, Christian Simpore, home". Both pages read it. | `src/content/site.ts` |
| 4 | Name the project in each "GitHub" link | A project's link can carry a `name`, used as its `aria-label`: "GitHub, FitFuel", "GitHub, Budget Tracker", "GitHub, Task Manager". The text on screen is still "GitHub". The Lumin link and the GitHub profile link in Contact need no name. | `src/content/site.ts`, `src/components/home/ProjectCard.tsx` |
| 5 | Site address | `https://christian-simpore.netlify.app` is confirmed (Q8). No change. | — |

Changes 2, 3 and 4 move no pixel: the homepage diffs are still 0. Change 1 is the one place where the build now looks different from the reference at 1440, on purpose.

### 20.1 Results

| Check | Result |
|---|---|
| Visual diff, homepage at 1440 | 0.000%: 0 of 9,593,280 pixels |
| Visual diff, homepage at 390 | 0.000%: 0 of 4,406,220 pixels |
| Visual diff, `/system` at 1440, title block left out (20.2) | 0.000%: 0 of 6,940,800 pixels |
| Behaviour checks | All pass, with a new group of checks (below) |
| Lighthouse mobile, homepage | Performance 99, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse mobile, `/system` | Performance 100, Accessibility 100 (was 98), Best Practices 100, SEO 100 |
| Lighthouse "visible text not in the accessible name" | Passes on both pages (was failing, weight 0) |

`npm run check:interactions` gained a section so these four changes cannot quietly regress. On both pages: heading levels never skip (14 headings on the homepage, 8 on `/system`); every `aria-label` on a link contains the text on screen; no two links share a name and lead to different places. On `/system`: the title does not cover its intro at 1024, 1440 or 1920 wide.

The stacked title was also read by eye in screenshots at 1440 and 1920.

`npm run compare:dom` on the principles row now reports three differences, `tag: <h3> → <h2>`, and nothing else: the boxes and computed styles are the same as the reference's.

### 20.2 How `/system` is compared with the reference now

The stacked title block is 345px tall where the design's is 151px, so the page is 194px taller at 1440 (5,244 against 5,051) and everything after the title sits lower. A whole-page diff would report all of it as different.

`npm run compare` therefore cuts the title block out of both screenshots for `system-1440` and compares the rest: the header strip above it, and everything from the principles down to the footer. That is 4,820 of the reference's 5,051 rows. The cut runs from the top of the title block to 16px above the principles, so the registration crosses that hang over the principles' top edge are still compared.

One adjustment makes that comparison exact. The two title blocks differ in height by 193.75px, which is not a whole number of pixels, so everything after them would sit a quarter of a pixel off the reference's grid, and would round to different pixels in places. The script pads the build's title block by that fraction (0.25px) before the screenshot and prints the amount. Without the padding 13,513 pixels (0.2%) differ; with it, none. So outside the title block, `/system` is still pixel-identical to the reference.

The title block itself is no longer compared with anything. The overlap check in `check:interactions` and the screenshots above are what cover it.

### 20.3 Still open

**Design limits, ported as they are**

- The Lumin note is squeezed into three lines against the card edge between about 1257 and 1430 wide (Q4).
- On `/system`, the colour cards sit in one column between about 761 and 830 wide (section 18.3).
- On phones narrower than about 370px, the enlarged hit areas of neighbouring nav links overlap.
- `scroll-behavior: smooth` is not turned off by reduced motion (Q12).

**To do, from the prompt**

- Portrait image (`About.tsx` has the instructions)
- `og:image`: 1200×630 at `public/og-image.png`
- Optional: real screenshots in place of the project mock-ups

Done since: `public/resume.pdf` was replaced with a new one-page résumé on 29 November 2026.
