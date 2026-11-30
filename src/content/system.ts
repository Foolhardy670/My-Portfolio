/**
 * Copy for the /system page, verbatim from design-reference/design-system.html.
 * Kept apart from site.ts so the homepage copy stays easy to scan.
 *
 * Copy is final: keep the typographic apostrophes (’), em dashes (—),
 * middle dots (·) and the − minus sign exactly as written.
 *
 * Sections appear below in page order.
 */
import { ACCENT } from '../config.ts'

export interface SystemSectionCopy {
  index: string
  label: string
  meta: string
  title?: string
  intro?: string
}

/* --------------------------------------------------------------- Header */

/** The mono strip across the top. The [KCS] mark before `page` links home. */
export const header = {
  page: 'Design system',
  version: 'Redline v1.0',
  date: 'November 2026',
} as const

/* ---------------------------------------------------------------- Title */

export const title = {
  /** The h1. The Redline period is added by the component. */
  name: 'Redline',
  /** Text on the dimension line under the h1. Decorative, hidden from assistive tech. */
  tag: 'The measurement is the ornament',
  /** The intro opens in Bone and continues in Ash. */
  lead: 'A precision system for a designer who ships code.',
  rest: 'Graphite ground, one signal color, and the designer’s own spec marks — grids, dimensions, hit boxes — used as decoration, so the craft is visible on every page.',
} as const

/* ----------------------------------------------------------- Principles */

export const principles = [
  {
    index: 'R/01',
    title: 'Annotation is ornament',
    body: 'Column guides, dimension lines and spec tags decorate the page. They can be switched off without losing a single piece of content.',
  },
  {
    index: 'R/02',
    title: 'One signal',
    body: 'Redline is kept for the primary action, emphasis and measurement. Never a background wash, never body text.',
  },
  {
    index: 'R/03',
    title: 'Projects bring the color',
    body: 'The frame stays monochrome so each case study keeps its own palette — lime, navy, lavender, dusk — without a fight.',
  },
] as const

/* ------------------------------------------------------------ (A) Color */

export const colorSection = {
  index: '(A)',
  label: 'Color',
  meta: '9 tokens · WCAG ratios vs ink.950',
  title: 'Color',
  intro:
    'Cool graphite inks, warm bone text and one hot signal. Every text token clears AA on every ink; bone and ash clear AAA.',
} as const satisfies SystemSectionCopy

/** The letters set on every swatch. */
export const swatchSample = 'Aa'

export type ColorTokenId =
  | 'ink950'
  | 'ink925'
  | 'ink900'
  | 'bone'
  | 'ash'
  | 'smoke'
  | 'redline'
  | 'mint'

export interface ColorToken {
  id: ColorTokenId
  name: string
  /** The value as printed on the card. The swatch itself is painted from tokens.css. */
  value: string
  /** The caption in the corner of the swatch. */
  note: string
  use: string
  token: string
}

export const colorTokens: readonly ColorToken[] = [
  {
    id: 'ink950',
    name: 'Ink 950',
    value: '#0B0C0E',
    note: 'Bone 16.4:1',
    use: 'Ground. The page itself.',
    token: 'ink.950',
  },
  {
    id: 'ink925',
    name: 'Ink 925',
    value: '#0E1013',
    note: 'Dot grid 20px',
    use: 'Stage. Media wells, with a canvas dot grid.',
    token: 'ink.925',
  },
  {
    id: 'ink900',
    name: 'Ink 900',
    value: '#121417',
    note: 'Bone 15.5:1',
    use: 'Surface. Project cards and panels.',
    token: 'ink.900',
  },
  {
    id: 'bone',
    name: 'Bone',
    value: '#EDEBE5',
    note: 'AAA 16.4:1',
    use: 'Primary text, headlines, hover fills.',
    token: 'text.primary',
  },
  {
    id: 'ash',
    name: 'Ash',
    value: '#A6A59E',
    note: 'AAA 7.9:1',
    use: 'Secondary text, body paragraphs.',
    token: 'text.secondary',
  },
  {
    id: 'smoke',
    name: 'Smoke',
    value: '#85847E',
    note: 'AA 5.2:1',
    use: 'Labels and meta. Never below 11px.',
    token: 'text.meta',
  },
  {
    id: 'redline',
    name: 'Redline',
    // Printed from config, so the card stays true if the accent is changed.
    // The two ratios quoted beside it were measured for #FF5533.
    value: ACCENT,
    note: 'Ink on it 6.2:1',
    use: 'Signal: primary action, emphasis, measurement. 6.2:1 on ground.',
    token: 'signal',
  },
  {
    id: 'mint',
    name: 'Mint',
    value: '#5EE6B0',
    note: '12.4:1 on ground',
    use: 'Status only: available, live, shipped.',
    token: 'status.live',
  },
]

/** The ninth card: three hairline strengths in place of a flat swatch. */
export const lineToken = {
  name: 'Line',
  value: 'Bone @ 10 · 16 · 22',
  use: 'Hairlines, emphasis rules, ghost-button borders.',
  token: 'line.subtle · line.strong · line.control',
  steps: [
    { id: 'subtle', label: '10%' },
    { id: 'strong', label: '16%' },
    { id: 'control', label: '22%' },
  ],
} as const

/* ------------------------------------------------------------- (B) Type */

export const typeSection = {
  index: '(B)',
  label: 'Typography',
  meta: 'Archivo variable · JetBrains Mono',
  title: 'Type',
  intro:
    'One variable family does two jobs: expanded and heavy for display, normal width for reading. Mono carries every label, index and spec.',
} as const satisfies SystemSectionCopy

/** One row of the type scale: its name, a two-line spec, and the words set in it. */
export const typeScale = {
  displayXl: {
    name: 'display/xl',
    spec: ['Archivo wdth 125 · 800', '164 / 0.86 · −4.5% · caps'],
    /** The Redline period is added by the component. */
    sample: 'Work',
  },
  displayL: {
    name: 'display/l',
    spec: ['Archivo wdth 125 · 800', '108 / 0.88 · −4.5% · caps'],
    sample: 'Selected',
  },
  heading1: {
    name: 'heading/1',
    spec: ['Archivo wdth 125 · 800', '80 / 0.90 · −4%'],
    sample: 'SLATE',
  },
  statement: {
    name: 'statement',
    spec: ['Archivo · 500', '46 / 1.10 · −2.5%'],
    /** Opens in Bone and ends in Smoke. */
    sample: { lead: 'I design interfaces people trust —', rest: 'then I build them.' },
  },
  heading3: {
    name: 'heading/3',
    spec: ['Archivo · 600', '24 / 1.15 · −2%'],
    sample: 'Shame-free by default',
  },
  bodyL: {
    name: 'body/l',
    spec: ['Archivo · 400', '22 / 1.40 · −1%'],
    sample: 'A credit card payoff app where the bank is the villain — and you’re the hero.',
  },
  body: {
    name: 'body',
    spec: ['Archivo · 400 · Ash', '17 / 1.60 · max 64ch'],
    sample:
      'I take products from first sketch to production — research, interaction design, design systems and the code that ships them.',
  },
  label: {
    name: 'label',
    spec: ['JetBrains Mono · 400', '12 / 1.4 · +8% · caps'],
    sample: { index: '(01)', text: 'Work — 05 projects' },
  },
  specTag: {
    name: 'spec-tag',
    spec: ['JetBrains Mono · 500', '11 / 1.2 · +6% · on signal'],
    sample: 'Hit 48 · AAA 15.9:1',
  },
} as const

/* -------------------------------------------------------- (C) Structure */

export const structureSection = {
  index: '(C)',
  label: 'Space · shape · layout',
  meta: '4-point base',
  title: 'Structure',
  intro:
    'Generous, measured, repeatable. Hairlines do the work shadows usually do; the only shadow lifts device frames off the stage.',
} as const satisfies SystemSectionCopy

export interface SpacingStep {
  token: string
  /** The step in px. Also the width of the bar drawn beside it. */
  px: number
  use?: string
}

export const spacing = {
  title: 'Spacing',
  steps: [
    { token: 's-1', px: 4 },
    { token: 's-2', px: 8 },
    { token: 's-3', px: 12 },
    { token: 's-4', px: 16 },
    { token: 's-5', px: 24, use: 'gutter' },
    { token: 's-6', px: 32 },
    { token: 's-7', px: 48, use: 'card padding' },
    { token: 's-8', px: 64, use: 'page margin' },
    { token: 's-9', px: 96, use: 'hero rhythm' },
    { token: 's-10', px: 128, use: 'section' },
  ] as readonly SpacingStep[],
} as const

export const radius = {
  title: 'Radius & elevation',
  steps: [
    { id: 'xs', name: 'r-xs 4', use: 'tags, spec marks' },
    { id: 'sm', name: 'r-sm 10', use: 'inputs, small UI' },
    { id: 'md', name: 'r-md 20', use: 'stages, swatches' },
    { id: 'lg', name: 'r-lg 24', use: 'project cards' },
    { id: 'pill', name: 'r-pill', use: 'buttons, chips' },
    { id: 'lift', name: 'lift', use: 'device frames only' },
  ],
  note: 'lift = 0 40px 80px −30px rgba(0,0,0,.85) + 1px inner rim',
} as const

export const layoutGrid = {
  title: 'Layout grid',
  facts: [
    { label: 'Columns', value: '12' },
    { label: 'Gutter', value: '24 · s-5' },
    { label: 'Margin', value: 'clamp(20, 4.5vw, 64)' },
    { label: 'Max width', value: '1440' },
  ],
  note: 'Grids use auto-fit with a minimum column, so cards fall to one column on a phone. Annotations hide below 760px.',
} as const

/* ------------------------------------------------------- (D) Components */

export const componentsSection = {
  index: '(D)',
  label: 'Components',
  meta: 'Controls · labels · annotation kit',
  title: 'Components',
  intro:
    'Pill controls with 44px minimum targets. Focus is always a bone ring with a 4px gap — visible on every surface, independent of the accent.',
} as const satisfies SystemSectionCopy

/** Captions over the control specimens. Written in caps in the design, not transformed. */
export const controlCaptions = {
  primaryRest: 'PRIMARY · REST',
  primaryHover: 'PRIMARY · HOVER',
  primaryFocus: 'PRIMARY · FOCUS',
  ghostRest: 'GHOST · REST',
  ghostHover: 'GHOST · HOVER',
  textLink: 'TEXT LINK',
  sectionLabel: 'SECTION LABEL',
  status: 'STATUS',
  toolChip: 'TOOL CHIP',
} as const

export const controlLabels = {
  primary: 'See work',
  ghost: 'Get in touch',
  textLink: 'GitHub',
  sectionLabel: { index: '(01)', label: 'Work', meta: '05' },
  live: 'Live',
  shipped: 'Shipped · iOS',
  chips: ['Design systems', 'SwiftUI'],
} as const

export const annotationKit = {
  vertical: {
    tag: '96 · S-9',
    name: 'Dimension · vertical',
    note: '1px line, 9px end ticks, tag beside.',
  },
  horizontal: {
    tag: 'W 1312',
    name: 'Dimension · horizontal',
    note: 'Tag rides the centre of the line.',
  },
  hitBox: {
    target: 'Continue',
    tag: 'HIT 44',
    name: 'Hit box',
    note: 'Dashed outline, inset −6px, tag on the edge.',
  },
  crosshair: {
    name: 'Crosshair',
    note: '13px registration mark on rule starts and frame corners.',
  },
  cursorFlag: {
    flag: 'Christian',
    name: 'Cursor flag',
    note: 'Once per page, in the hero. The designer is in the file.',
  },
  frameLabel: {
    title: 'True cost',
    dimensions: '390 × 844',
    name: 'Frame label',
    note: 'Names every screen like an artboard: glyph, title, size.',
  },
} as const

/* ----------------------------------------------------------- (E) Motion */

/** The one section with no display title or intro. */
export const motionSection = {
  index: '(E)',
  label: 'Motion',
  meta: 'One curve',
} as const satisfies SystemSectionCopy

export const motion = {
  curve: {
    /** Read out in place of the drawing. */
    description: 'Easing curve, fast out and long settle',
    name: 'Ease',
    value: 'cubic-bezier(.2, .7, .1, 1)',
  },
  unit: 'ms',
  durations: [
    { value: '240', name: 'Fast', note: 'Hover, press, colour changes. Buttons rise 2px.' },
    { value: '600', name: 'Slow', note: 'Media lift on card hover. Previews rise 8px.' },
    {
      value: '0',
      name: 'Reduced motion',
      note: 'Marquee, pulses and lifts all stop under prefers-reduced-motion.',
    },
  ],
} as const

/* --------------------------------------------------------------- Footer */

export const footer = {
  version: 'Redline v1.0',
  credit: 'Designed by Christian Simpore',
  type: 'Archivo · JetBrains Mono · Google Fonts',
} as const
