/**
 * All site copy and project data.
 * Keep the typographic apostrophes (’), em dashes (—), middle dots (·)
 * and the − minus sign consistent throughout.
 *
 * The text drawn inside the project mock-ups is illustrative and hidden
 * from assistive tech; each project's `caption` provides the accessible
 * description.
 */

export const site = {
  /** Production origin. Used for the canonical link and Open Graph URLs. */
  url: 'https://christian-simpore.netlify.app',
  name: 'Christian Simpore',
  /** The letters of the [KCS] mark. */
  monogram: 'KCS',
  description:
    'Product designer and design engineer in Salt Lake City. I take web and mobile products from research and design systems to production code — 2 apps shipped to the App Store.',
} as const

export interface PageMeta {
  path: string
  title: string
  description?: string
}

export const pages = {
  home: {
    path: '/',
    title: 'Christian Simpore — Product Designer & Design Engineer',
    description: site.description,
  },
  system: {
    path: '/system',
    title: 'Redline — Design system · Christian Simpore',
    description:
      'Redline v1.0: tokens, WCAG AA/AAA contrast ratios, variable typography, 4-point spacing, component states and reduced-motion rules by Christian Simpore.',
  },
  slate: {
    path: '/work/slate',
    title: 'SLATE Case Study — Christian Simpore',
    description:
      'How I designed, built and shipped SLATE for iOS: 23 features cut, onboarding reduced from 29 taps to 4, 8 visual system versions, and 316 automated WCAG contrast checks.',
  },
} as const satisfies Record<string, PageMeta>

export const links = {
  resume: '/resume.pdf',
  email: 'mailto:konteysimpore@gmail.com',
  linkedin: 'https://www.linkedin.com/in/christian-simpore-b7b38025b/',
  github: 'https://github.com/Foolhardy670',
  slate: 'https://withslate.co',
  lumin: 'https://www.meetlumin.app/',
  system: '/system',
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
  status: 'Open to Product Design roles',
  resume: 'Résumé',
} as const

/* ----------------------------------------------------------------- Hero */

export const hero = {
  meta: {
    index: '(00)',
    edition: 'Portfolio — 2026',
    role: 'Product Designer · Design Engineer',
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
    { label: 'Now', value: 'Designing & shipping SLATE & Lumin for iOS' },
    { label: 'Education', value: 'B.S. Web & User Experience, Weber State ’25' },
    { label: 'Focus', value: 'Product design · Design systems · UX research' },
    { label: 'Builds in', value: 'React · TypeScript · SwiftUI · Supabase' },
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
  'React & TypeScript',
  'SwiftUI',
  'Design engineering',
] as const

/* ----------------------------------------------------------------- Work */

export const work = {
  label: { index: '(01)', label: 'Work', meta: '03 projects' },
  /** Lines of the h2. The last gets the Redline period. */
  title: ['Selected', 'work'],
  intro:
    'Two apps live on the App Store and a documented WCAG-verified design system — real products, real constraints and code I can defend line by line.',
} as const

/** 01, the featured project. */
export const slate = {
  eyebrow: '01 — Featured',
  status: 'Live on the App Store',
  title: 'SLATE',
  lede: 'A credit card payoff app where the bank is the villain — and you’re the hero.',
  description:
    'Designed and engineered solo across 4 design-system iterations and a full v1.3 redesign. Three decision engines — True Cost, Cashback Illusion and Interest Reality — plus Plaid/PDF onboarding and an 80/20 deterministic-AI coach turn APR math into plain, shame-free choices.',
  facts: [
    { term: 'Role', detail: 'Founder · Product designer · Sole engineer' },
    { term: 'Platform', detail: 'iOS · SwiftUI · Web (Next.js)' },
    { term: 'Stack', detail: 'Supabase, Plaid, RevenueCat, Claude API' },
    { term: 'Timeline', detail: '2025 — present' },
  ],
  action: { label: 'Read case study', href: '/work/slate' },
  secondaryAction: { label: 'Visit withslate.co', href: links.slate },
  chip: 'Shipped · iOS',
  /** Read by screen readers in place of the two phone mock-ups. */
  caption:
    'SLATE iOS screens: the True cost view showing what a balance really costs, and the Cashback check comparing rewards earned with interest paid.',
  frames: {
    trueCost: { title: 'True cost', dimensions: '390 × 844' },
    cashback: { title: 'Cashback check', dimensions: '390 × 844' },
  },
} as const

export type ProjectId = 'lumin' | 'redline'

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
  link: { label: string; name?: string; href: string; external?: boolean }
  /** The small label in the corner of the stage. */
  chip: string
  /** Read by screen readers in place of the mock-up. */
  caption: string
}

/** 02 and 03, in display order. */
export const projects: readonly Project[] = [
  {
    id: 'lumin',
    index: '02',
    kind: 'iOS app · React Native',
    title: 'Lumin',
    description:
      'A quiet devotional app — four daily moments, a private prayer space and an offline Bible reader. Eliminated streaks and guilt notifications based on intrinsic-motivation research, plus a consent-first AI flow built for Apple Guidelines 5.1.1 & 5.1.2.',
    stack: 'React Native · Expo · Supabase · RevenueCat',
    link: { label: 'meetlumin.app', href: links.lumin, external: true },
    chip: 'Shipped · iOS',
    caption:
      'Lumin on iPhone: the Today screen with a morning verse and the four daily moments — Morning Anchor, Midday, Evening Reflection and Night — shown without streaks or counts.',
  },
  {
    id: 'redline',
    index: '03',
    kind: 'Design system · Web',
    title: 'Redline System',
    description:
      'A precision token-based design system built for this portfolio — WCAG AA/AAA contrast ratios, variable typography, a 4-point spacing scale, 44px focus-verified controls and reduced-motion rules documented live in code.',
    stack: 'React · TypeScript · CSS Modules · WCAG AAA',
    link: {
      label: 'Explore system',
      name: 'Explore system, Redline design system',
      href: links.system,
      external: false,
    },
    chip: 'Live spec · v1.0',
    caption:
      'Redline design system specimen showing color tokens with WCAG contrast ratios, Archivo Expanded type scale, 4-point spacing tokens and accessible button states.',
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

export interface ExperienceItem {
  role: string
  org: string
  when: string
  summary: string
}

export const about = {
  label: { index: '(03)', label: 'About', meta: 'Experience, toolkit & education' },
  portrait: {
    alt: 'Portrait of Kontey Christian Simpore',
    caption: 'Kontey Christian Simpore',
    ratio: '4 : 5',
  },
  /** Lines of the h2. The last gets the Redline period. */
  title: ['A designer', 'who ships'],
  lede: 'I’m Kontey Christian Simpore — a product designer who builds in production code.',
  paragraphs: [
    'After graduating in Web & User Experience from Weber State University and shipping responsive web redesigns across two internships, I founded Slate Financial and built SLATE and Lumin end to end: research, brand, design systems, SwiftUI & React Native apps, backend and App Store launches.',
    'I’m drawn to products people feel anxious about — money, health, daily focus — where the job is to make the next step feel obvious and safe. I’m looking for a product team that sweats the details and ships.',
  ],
  experienceLabel: 'Experience',
  experience: [
    {
      role: 'Founder, Product Designer & Engineer',
      org: 'Slate Financial (SLATE & Lumin)',
      when: '2025 — Present',
      summary:
        'Designed, engineered and launched 2 live iOS apps on the App Store across SwiftUI, React Native, Next.js and Supabase.',
    },
    {
      role: 'Web Developer Intern',
      org: 'Rising Up Together · Salt Lake City, UT',
      when: 'May — Aug 2024',
      summary:
        'Redesigned responsive site visuals and navigation with cross-functional teams — lifting average session duration by 35% and search traffic by 20%.',
    },
    {
      role: 'UI/UX & Web Developer Intern',
      org: 'Wikicharities (JONI) · Ogden, UT',
      when: 'Jan — Apr 2024',
      summary:
        'Led 3 cross-functional design initiatives and restructured site IA — raising user engagement by 25% and organic search visibility by 30%.',
    },
  ] as readonly ExperienceItem[],
  toolkit: [
    {
      label: 'Design',
      items: [
        'Product design',
        'UX research',
        'Usability testing',
        'Information architecture',
        'Interaction design',
        'Prototyping',
        'Design systems',
        'Accessibility (WCAG)',
        'UX writing',
        'Figma',
      ],
    },
    {
      label: 'Build',
      items: [
        'React',
        'TypeScript',
        'Next.js',
        'SwiftUI',
        'React Native',
        'HTML & CSS',
        'Tailwind CSS',
        'Node & Express',
        'Python & Django',
        'PostgreSQL',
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
  resume: { label: 'View résumé', href: links.resume },
  availability:
    'Open to Product Designer, UI/UX & Design Engineer roles · Salt Lake City, UT (Hybrid & Remote)',
} as const

/* --------------------------------------------------------------- Footer */

export const footer = {
  copyright: '© 2026 Christian Simpore',
  /** Links to the design-system page. */
  system: { label: 'Designed & built in the Redline system', to: pages.system.path },
  type: 'Set in Archivo & JetBrains Mono',
  top: { label: 'Back to top', href: '#top' },
} as const
