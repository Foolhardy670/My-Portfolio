# Christian Simpore — portfolio

The "Redline" portfolio site. Vite, React and TypeScript, with plain CSS (global tokens plus CSS Modules). Static output, deployed on Netlify.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build on port 4173 |
| `npm run compare` | Build, then pixel-diff the site against `design-reference/` |
| `npm run compare:dom` | Build, then diff one section's structure and computed styles |
| `npm run check:interactions` | Build, then check hover states, motion, keyboard order, focus rings, hit targets and page widths |
| `npm run check:lighthouse` | Build, then run Lighthouse (mobile) on both pages |
| `npm run verify` | Build once, then run `compare`, `check:interactions` and `check:lighthouse` |

Needs Node 20.19 or newer. The check scripts need Playwright's browser once: `npx playwright install chromium`.

## Checking against the design

`npm run compare` screenshots the homepage at 1440 and 390 wide and `/system` at 1440, next to the matching reference file, with reduced motion on and fonts loaded. It writes `.ref.png`, `.app.png` and `.diff.png` for each to `compare-output/`, prints the share of mismatched pixels, and exits 1 if a 1440 page is over 1%.

On `/system` the title block is left out of the comparison. The site stacks the title above its intro, where the design sets them side by side and the title covers the start of the intro, so that band is cut from both screenshots and everything else is compared. `DESIGN_AUDIT.md`, section 20, has the details.

To check one section, pass a selector for each side. `--isolate` is implied: everything else is hidden so the section sits at the same place in both documents.

```
npm run compare -- --page=system --ref-sel="body > div > section:nth-of-type(4)" --app-sel="main > section:nth-of-type(4)"
```

`npm run compare:dom` takes the same selectors and compares the two subtrees element by element: tag, text, box, and the computed styles that affect appearance. Use it when the pixel diff shows a difference and you need to know which value caused it. Add `--isolate` while a page is unfinished.

`npm run check:interactions` covers what a screenshot cannot show. On the homepage it hovers every link and project card and compares the end state with the reference, and checks that the marquee and status pulse run and that they stop under reduced motion. On both pages it tabs through every control to confirm reading order and the focus ring, measures the clickable area of every link and button at 1440 and 390 wide, and confirms there is no horizontal scroll from 320 to 1440 wide and that the annotation layer hides at 760px. On `/system` it also checks that the REST specimen buttons react to a hover while the HOVER and FOCUS ones stay pinned, that the `[KCS]` mark leads home, and that the title does not cover its intro. Last, on both pages, it checks that heading levels never skip, that each `aria-label` on a link contains the text on screen, and that no two links share a name but lead to different places.

`npm run check:lighthouse` runs Lighthouse with its mobile preset on `/` and `/system`, prints the four scores and any scored audit that lost points, and writes the full reports to `compare-output/`. It exits 1 if Performance is under 90 or Accessibility, Best Practices or SEO is under 95. Lighthouse is fetched with `npx` the first time, so it is not a dependency. Performance moves a point or two between runs.

`npm run verify` is the whole definition of done in one command. Run it after adding the portrait or changing anything shared.

## Routes

| Path | Page |
|---|---|
| `/` | Homepage |
| `/system` | The Redline design-system sheet. Reached from the footer credit on the homepage; its `[KCS]` mark leads back. |

Any other path redirects to `/`.

## Where things live

| Path | Contents |
|---|---|
| `design-reference/` | The two approved design exports. The source of truth for every value. Never imported or deployed. |
| `DESIGN_AUDIT.md` | Inventory of the design, and the rules for porting it. Read section 8.3 before touching global CSS. |
| `src/config.ts` | `ACCENT` (re-themes the site) and `SHOW_ANNOTATIONS` |
| `src/content/site.ts` | Homepage copy, links and project data |
| `src/content/system.ts` | Copy for the `/system` page |
| `src/styles/tokens.css` | Design tokens. Every frame colour comes from here. |
| `src/styles/base.css` | Global base styles, focus ring, shared motion hooks |
| `src/components/annotations/` | The redline kit: dimension lines, spec tags, hit boxes, crosshairs, cursor flag, column guides, frame labels |
| `src/components/ui/` | Button, TextLink, SectionLabel, Chip, StatusPill, StageChip, Principle, Monogram, icons |
| `src/components/previews/` | Project mock-ups and the phone frame |
| `src/components/system/` | Sections of the `/system` page |
| `scripts/` | The verification scripts |
| `public/` | `resume.pdf`, `favicon.svg`, `robots.txt` |

## Build notes

- CSS is shipped unminified on purpose. See the comment in `vite.config.ts`. Lighthouse notes it as a possible 6 KiB saving; it does not cost a point.
- `netlify.toml` caches everything under `/assets/` for a year. Those file names carry a content hash, so this is safe.
- The display type depends on Archivo's variable width axis (`font-stretch: 125%`). The font link in `index.html` must keep both axes.

## To do

- Portrait image for the About section (see the comment in `src/components/home/About.tsx`)
- `og:image` (1200×630 at `public/og-image.png`)
- Optional: replace the project mock-ups with real screenshots
