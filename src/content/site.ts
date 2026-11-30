/**
 * All site copy and project data, verbatim from design-reference/.
 * Copy is final: keep the typographic apostrophes (’), em dashes (—),
 * middle dots (·) and the − minus sign exactly as written.
 *
 * Sections appear below in page order.
 *
 * The text drawn inside the project mock-ups (balances, task names and so
 * on) is not here. Those are illustrations, hidden from assistive tech, and
 * their text lives with the drawing in src/components/previews. What a
 * screen reader hears instead is each project's `caption` below.
 */

export const site = {
  /** Production origin. Used for the canonical link and Open Graph URLs. */
  url: 'https://christian-simpore.netlify.app',
  name: 'Christian Simpore',
  /** The letters of the [KCS] mark. */
  monogram: 'KCS',
  description:
    'UI/UX designer and front-end engineer in Salt Lake City. I take products from first sketch to production — research, interaction design, design systems and the code that ships them.',
} as const

export interface PageMeta {
  path: string
  title: string
}

export const pages = {
  home: {
    path: '/',
    title: 'Christian Simpore — UI/UX Designer & Front-end Engineer',
  },
  system: {
    path: '/system',
    title: 'Redline — Design system',
  },
} as const satisfies Record<string, PageMeta>

export const links = {
  resume: '/resume.pdf',
  email: 'mailto:konteysimpore@gmail.com',
  linkedin: 'https://www.linkedin.com/in/christian-simpore-b7b38025b/',
  github: 'https://github.com/Foolhardy670',
  slate: 'https://withslate.co',
  fitfuel: 'https://github.com/Foolhardy670/fitfuel',
  budgetTracker: 'https://github.com/Foolhardy670/budget_tracker',
  taskManager: 'https://github.com/Foolhardy670/mycrudapp',
  lumin: 'https://www.meetlumin.app/',
} as const

/* ------------------------------------------------------------------ Nav */

export const nav = {
  /**
   * Accessible name of the [KCS] mark, which links to the top of the page.
   * It starts with the letters on screen, so "click KCS" works in voice control.
   */
  homeLabel: 'KCS, Christian Simpore, home',
  links: [
    { index: '01', label: 'Work', href: '#work' },
    { index: '02', label: 'Principles', href: '#principles' },
    { index: '03', label: 'About', href: '#about' },
    { index: '04', label: 'Contact', href: '#contact' },
  ],
  status: 'Open to UI/UX roles',
  resume: 'Résumé',
} as const

/* ----------------------------------------------------------------- Hero */

export const hero = {
  meta: {
    index: '(00)',
    edition: 'Portfolio — 2026',
    role: 'UI/UX Designer · Front-end Engineer',
    location: 'Salt Lake City, Utah',
  },
  /** The two lines of the h1. The second gets the Redline period. */
  name: { first: 'Christian', last: 'Simpore' },
  /** Text on the redline marks around the name. Decorative, hidden from assistive tech. */
  annotations: {
    capHeight: 'Cap 0.70em',
    typeSpec: 'Archivo Expanded 800 · −4.5%',
    cursor: 'Christian',
    rhythm: '96 · s-9',
  },
  /** One sentence, the second half in Smoke. The lead keeps its trailing space. */
  statement: {
    lead: 'I design interfaces people trust — ',
    rest: 'then I build them in code.',
  },
  intro: site.description,
  actions: {
    work: { label: 'See selected work', href: '#work' },
    contact: { label: 'Get in touch', href: '#contact' },
  },
  facts: [
    { label: 'Now', value: 'Designing & shipping SLATE for iOS' },
    { label: 'Education', value: 'B.S. Web & User Experience, Weber State ’25' },
    { label: 'Focus', value: 'Product design · Design systems · Accessibility' },
    { label: 'Builds in', value: 'React · SwiftUI · Supabase' },
  ],
} as const

/* -------------------------------------------------------------- Marquee */

/** Nine capabilities. They alternate Bone and Smoke, starting with Bone. */
export const marquee = [
  'Product design',
  'Interaction design',
  'Design systems',
  'UX research',
  'Prototyping',
  'Accessibility',
  'React',
  'SwiftUI',
  'Front-end engineering',
] as const

/* ----------------------------------------------------------------- Work */

export const work = {
  label: { index: '(01)', label: 'Work', meta: '05 projects' },
  /** Lines of the h2. The last gets the Redline period. */
  title: ['Selected', 'work'],
  intro:
    'Two apps live on the App Store and three full-stack builds — each a real problem, real code and an interface I can defend line by line.',
} as const

/** 01, the featured project. */
export const slate = {
  eyebrow: '01 — Featured',
  status: 'Live on the App Store',
  title: 'SLATE',
  lede: 'A credit card payoff app where the bank is the villain — and you’re the hero.',
  description:
    'I designed and built SLATE solo: research, brand, interface and code. Three original engines — True Cost, Cashback Illusion and Interest Reality — turn APR math into plain, shame-free decisions.',
  facts: [
    { term: 'Role', detail: 'Founder · Product designer · Sole engineer' },
    { term: 'Platform', detail: 'iOS · SwiftUI' },
    { term: 'Stack', detail: 'Supabase, Plaid, RevenueCat, Claude API' },
    { term: 'Timeline', detail: '2025 — now' },
  ],
  action: { label: 'Visit withslate.co', href: links.slate },
  chip: 'Shipped · iOS',
  /** Read by screen readers in place of the two phone mock-ups. */
  caption:
    'SLATE iOS screens: the True cost view showing what a balance really costs, and the Cashback check comparing rewards earned with interest paid.',
  frames: {
    trueCost: { title: 'True cost', dimensions: '390 × 844' },
    cashback: { title: 'Cashback check', dimensions: '390 × 844' },
  },
} as const

export type ProjectId = 'fitfuel' | 'budget' | 'tasks' | 'lumin'

export interface Project {
  id: ProjectId
  /** Two-digit position in the work list. */
  index: string
  /** Platform and framework, shown beside the index. */
  kind: string
  title: string
  description: string
  /** Tech stack, shown in mono in the card footer. */
  stack: string
  /**
   * `name` is the accessible name, for a label that does not say where the
   * link goes on its own. It must start with the label.
   */
  link: { label: string; name?: string; href: string }
  /** The small label in the corner of the stage. */
  chip: string
  /** Read by screen readers in place of the mock-up. */
  caption: string
}

/** 02 to 05, in display order. */
export const projects: readonly Project[] = [
  {
    id: 'fitfuel',
    index: '02',
    kind: 'Web app · React',
    title: 'FitFuel',
    description:
      'A nutrition and fitness tracker that reads like a training partner, not a calorie cop — daily targets, macros and meals at a glance.',
    stack: 'React · JavaScript · Sass · HTML/CSS',
    link: { label: 'GitHub', name: 'GitHub, FitFuel', href: links.fitfuel },
    chip: 'UI refresh · 2026',
    caption:
      'FitFuel dashboard: a daily calorie ring, macro progress bars and a list of today’s meals.',
  },
  {
    id: 'budget',
    index: '03',
    kind: 'Web app · Django',
    title: 'Budget Tracker',
    description:
      'A personal finance app for logging income and expenses, sorting every transaction into a category and seeing the month at a glance.',
    stack: 'Python · Django · HTML/CSS',
    link: { label: 'GitHub', name: 'GitHub, Budget Tracker', href: links.budgetTracker },
    chip: 'UI refresh · 2026',
    caption:
      'Budget Tracker dashboard: monthly income, spending and net totals, a six-month income versus spending chart and spending by category.',
  },
  {
    id: 'tasks',
    index: '04',
    kind: 'Full-stack · MERN',
    title: 'Task Manager',
    description:
      'A full-stack CRUD app for creating, editing and closing out tasks — designed so the everyday actions take one click and never lose your place.',
    stack: 'React · Node · Express · MongoDB',
    link: { label: 'GitHub', name: 'GitHub, Task Manager', href: links.taskManager },
    chip: 'UI refresh · 2026',
    caption:
      'Task Manager board with To do, In progress and Done columns of task cards, each tagged by area.',
  },
  {
    id: 'lumin',
    index: '05',
    kind: 'iOS app · React Native',
    title: 'Lumin',
    description:
      'A quiet devotional app — four daily moments, a private prayer space and the full Bible. No streaks, no counts, nothing measured, so it’s easy to come back to, even after months away.',
    stack: 'React Native · Expo · Supabase · RevenueCat',
    link: { label: 'meetlumin.app', href: links.lumin },
    chip: 'Shipped · iOS',
    caption:
      'Lumin on iPhone: the Today screen with a morning verse and the four daily moments — Morning Anchor, Midday, Evening Reflection and Night — shown without streaks or counts.',
  },
]

/* ----------------------------------------------------------- Principles */

export const principles = {
  label: { index: '(02)', label: 'Principles', meta: '4 rules' },
  title: ['How I work'],
  intro:
    'Four rules I design by — most of them learned shipping a money app to people carrying real debt.',
  items: [
    {
      index: 'P/01',
      title: 'Shame-free by default',
      body: 'People open money and health apps on their worst days. Tone, defaults and empty states should never make them feel small.',
    },
    {
      index: 'P/02',
      title: 'Clarity over cleverness',
      body: 'If a screen needs a tooltip to explain itself, I redraw it. Plain words, honest numbers and one obvious next step.',
    },
    {
      index: 'P/03',
      title: 'Accessible as drawn',
      body: 'Contrast, hit targets, focus order and screen-reader labels belong to the first pass — not the cleanup sprint.',
    },
    {
      index: 'P/04',
      title: 'Design it, then ship it',
      body: 'I prototype in real code, so what gets approved is what users get — down to the pixel, the edge case and the loading state.',
    },
  ],
} as const

/* ---------------------------------------------------------------- About */

export const about = {
  label: { index: '(03)', label: 'About', meta: 'Toolkit & education' },
  /** The portrait is a placeholder until a real photo is supplied. */
  portrait: { monogram: 'KCS', caption: '[ Portrait ]', ratio: '4 : 5' },
  /** Lines of the h2. The last gets the Redline period. */
  title: ['A designer', 'who ships'],
  lede: 'I’m Christian Simpore — a UI/UX designer who writes the code too.',
  paragraphs: [
    'I studied Web & User Experience at Weber State University, then founded Slate Financial and built SLATE end to end: the research, the brand, the interface, the SwiftUI app, the backend and the App Store launch.',
    'I’m drawn to products people feel anxious about — money, health, time — where the job is to make the next step feel obvious and safe. I’m looking for a product team that sweats the details and ships.',
  ],
  toolkit: [
    {
      label: 'Design',
      items: [
        'UX research',
        'Information architecture',
        'Interaction design',
        'Prototyping',
        'Design systems',
        'Accessibility (WCAG)',
        'Brand & visual design',
        'UX writing',
      ],
    },
    {
      label: 'Build',
      items: [
        'HTML & CSS',
        'JavaScript',
        'React',
        'SwiftUI',
        'Sass',
        'Bootstrap',
        'Node & Express',
        'Python & Django',
        'SQL & Postgres',
        'MongoDB',
        'Supabase',
      ],
    },
  ],
  education: {
    label: 'Education',
    school: 'Weber State University',
    degree: 'B.S. Web & User Experience — Full Stack Web Development',
    when: 'Fall 2025 · Ogden, UT',
  },
} as const

/* -------------------------------------------------------------- Contact */

export const contact = {
  label: { index: '(04)', label: 'Contact', meta: 'Say hello' },
  /** The h2. The lead keeps its trailing space; the accent is set in Redline. */
  title: { lead: 'Let’s build something people ', accent: 'trust.' },
  email: { label: 'konteysimpore@gmail.com', href: links.email },
  profiles: [
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'GitHub', href: links.github },
  ],
  resume: { label: 'Download résumé', href: links.resume },
  availability: 'Open to UI/UX, product design and front-end roles · Salt Lake City, Utah',
} as const

/* --------------------------------------------------------------- Footer */

export const footer = {
  copyright: '© 2026 Christian Simpore',
  /** Links to the design-system page. */
  system: { label: 'Designed & built in the Redline system', to: pages.system.path },
  type: 'Set in Archivo & JetBrains Mono',
  top: { label: 'Back to top', href: '#top' },
} as const
