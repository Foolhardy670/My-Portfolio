import screen00 from '../assets/slate/first-run/00-welcome.jpg'
import screen01 from '../assets/slate/first-run/01-intent.jpg'
import screen02 from '../assets/slate/first-run/02-balance.jpg'
import screen03 from '../assets/slate/first-run/03-apr.jpg'
import screen04 from '../assets/slate/first-run/04-dailyCost.jpg'
import screen05 from '../assets/slate/first-run/05-payment.jpg'
import screen06 from '../assets/slate/first-run/06-payoff.jpg'
import screen07 from '../assets/slate/first-run/07-anotherCard.jpg'
import screen08 from '../assets/slate/first-run/08-rewards.jpg'
import screen09 from '../assets/slate/first-run/09-trade.jpg'
import screen10 from '../assets/slate/first-run/10-lever.jpg'
import screen11 from '../assets/slate/first-run/11-why.jpg'
import screen12 from '../assets/slate/first-run/12-plan.jpg'
import screen13 from '../assets/slate/first-run/13-save.jpg'
import homeShot from '../assets/slate/home.jpg'
import ledgerOctShot from '../assets/slate/ledger-oct.jpg'
import payoffShot from '../assets/slate/payoff.jpg'
import paywallShot from '../assets/slate/paywall.jpg'
import planA11yShot from '../assets/slate/plan-accessibility.jpg'
import planVellumShot from '../assets/slate/plan-vellum.jpg'

export const slateAssets = {
  home: homeShot,
  ledgerOct: ledgerOctShot,
  planVellum: planVellumShot,
  planA11y: planA11yShot,
  payoff: payoffShot,
  paywall: paywallShot,
  filmVideo: '/media/slate-film.mp4',
  filmPoster: '/media/slate-film.jpg',
} as const

export const slateLinks = {
  appStore: 'https://apps.apple.com/us/app/slate-credit-card-debt-payoff/id6761289707',
  website: 'https://withslate.co',
} as const

export const slateHero = {
  eyebrow: '(01) Case study · Shipped iOS app',
  status: 'Live on the App Store',
  title: 'SLATE',
  lede: 'An iPhone app that shows what your credit card costs you each day, and the month you will be done paying it.',
  highlights: [
    { value: '23', label: 'Features cut in one release', note: 'Plus 10 functions & 8 DB tables' },
    { value: '29 → 4', label: 'Taps to first personal number', note: 'Account creation moved last' },
    { value: '8th', label: 'Visual system iteration', note: 'From dark luxury to Vellum' },
    { value: '316', label: 'Automated contrast checks', note: 'Live token test on every build' },
  ],
  facts: [
    { term: 'Role', detail: 'Solo: product, UX/UI design & engineering' },
    { term: 'Timeline', detail: 'March — November 2026' },
    { term: 'Platform', detail: 'iPhone · iOS 17+ · SwiftUI' },
    { term: 'Stack', detail: 'SwiftUI, Supabase, Plaid, RevenueCat, Claude API' },
  ],
} as const

export const cutRows = [
  { removed: 'Budgets and spending rules', why: 'A budgeting feature inside an app about interest' },
  { removed: 'What-If Simulator', why: 'The fourth of six “pay more” screens doing the same job' },
  {
    removed: 'Emergency Fund card',
    why: 'The only number the user typed in, in an app built on bank data',
  },
  { removed: 'AI subscription finder', why: 'Its results produced too many false positives' },
  { removed: 'Monthly report', why: 'It had never produced a single report' },
] as const

export const onboardingComparison = [
  { before: 'Account first, five form fields', after: 'Account last, as “Save your plan”' },
  { before: '23 to 29 taps to a personal number', after: '4 taps' },
  {
    before: 'A fixed example shown as the user’s own',
    after: 'Only what the person typed, labelled “From what you entered”',
  },
  { before: 'Notification prompt at launch', after: 'Asked only after the person sees their numbers' },
] as const

export interface FirstRunStep {
  step: string
  name: string
  note: string
  src: string
  milestone?: string
}

export const firstRunSteps: readonly FirstRunStep[] = [
  { step: '00', name: 'Welcome', note: 'One promise, one button.', src: screen00 },
  {
    step: '01',
    name: 'Why are you here',
    note: 'First tap. The frame comes before any question.',
    src: screen01,
  },
  { step: '02', name: 'Balance', note: 'Second tap. Roughly is fine.', src: screen02 },
  {
    step: '03',
    name: 'APR',
    note: 'Third tap. The cost appears as you type.',
    src: screen03,
  },
  {
    step: '04',
    name: 'Cost per day',
    note: 'Fourth tap: the first personal number.',
    src: screen04,
    milestone: 'Tap 4 · First result',
  },
  {
    step: '05',
    name: 'Monthly payment',
    note: 'What you send now, and how much goes to interest.',
    src: screen05,
  },
  {
    step: '06',
    name: 'Payoff date',
    note: 'The month the debt is gone at this pace.',
    src: screen06,
  },
  {
    step: '07',
    name: 'Another card',
    note: 'More cards only if you have them.',
    src: screen07,
  },
  { step: '08', name: 'Rewards', note: 'Optional. Blank is allowed.', src: screen08 },
  {
    step: '09',
    name: 'The trade',
    note: 'What the bank pays back against what it charges.',
    src: screen09,
  },
  {
    step: '10',
    name: 'Move the date',
    note: 'Slide the payment, watch the month change.',
    src: screen10,
  },
  {
    step: '11',
    name: 'Your reason',
    note: 'It sits beside the date on the plan.',
    src: screen11,
  },
  { step: '12', name: 'Your plan', note: 'One date, three figures.', src: screen12 },
  {
    step: '13',
    name: 'Save your plan',
    note: 'The account comes last.',
    src: screen13,
    milestone: 'Account last',
  },
]

export const designEras = [
  {
    name: 'Obsidian & Champagne',
    when: 'March',
    chips: ['#0D0D0F', '#C9A96E'],
    why: 'Dark ground, a gold accent, serif headlines. Its harsh reds had no place in a product about debt.',
  },
  {
    name: 'Nightfall, then Terracotta',
    when: 'May',
    chips: ['#040405', '#FF5B37'],
    why: 'Dark only. Pure black looked like a default, and the accent sat too close to the error colour at small sizes.',
  },
  {
    name: 'Ink & Champagne',
    when: 'September',
    chips: ['#0C0B09', '#F4EFE7', '#D9B776'],
    why: 'Light and dark together for the first time. It looked like luxury. A debt app should look like evidence.',
  },
  {
    name: 'Ledger',
    when: 'September · shipped October',
    chips: ['#10151B', '#6FC0D8'],
    why: 'Graphite and paper, monospaced figures. One accent could only say “this is special”. Three could each say something different.',
  },
  {
    name: 'Vellum',
    when: 'November · live now',
    chips: ['#F6F6F8', '#5B3FD9', '#17804A', '#B8708F'],
    why: 'A light ground, three hues with fixed meanings, and one bold condensed figure leading each screen.',
  },
] as const

export const semanticHues = [
  {
    name: 'Iris',
    hex: '#5B3FD9',
    role: 'What the bank takes: interest, APR, cost per day.',
  },
  {
    name: 'Mint',
    hex: '#17804A',
    role: 'Ground gained: progress, interest avoided.',
  },
  {
    name: 'Blush',
    hex: '#B8708F',
    role: 'A human moment: the coach, your own message.',
  },
] as const

export const copyRewrites = [
  { before: 'Pay Now', after: 'See what’s due' },
  {
    before: 'Every tool, pointed at your interest.',
    after: 'Understand your cards. Keep more from the bank.',
  },
  {
    before: 'SLATE Pro is built to shrink this.',
    after: 'What you pay from here changes what the bank takes next.',
  },
] as const

export const whatWentWrong = [
  {
    title: 'App Review rejected the first build',
    body: 'It did not ask clearly enough before sending card data to an AI service. I designed and shipped an explicit consent step before any AI call fires.',
  },
  {
    title: 'The paywall failed at launch',
    body: 'Subscriptions were not yet propagated in the App Store, and the error copy told people to check their connection. One user left a 1-star review: “upgrading only shows an error”. The paywall now distinguishes store availability from network failures.',
  },
  {
    title: '“Save your plan” did not save the plan',
    body: 'A mid-November audit caught that the onboarding payoff plan was dropped when the account was created. Fixed on November 20 with end-to-end persistence checks.',
  },
] as const

export const lessons = [
  'Removing features was the most valuable design work I did. The app got clearer each time it did less.',
  'A written rule survives longer than a preference. “The debt figure is never red” survived eight visual redesigns because it was documented in the spec.',
  'I should have run moderated usability tests before launch, not after. That is the first thing I would change next time.',
] as const
