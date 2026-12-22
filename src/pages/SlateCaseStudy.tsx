import { Link } from 'react-router-dom'
import { OnboardingFilmstrip } from '../components/case-study/OnboardingFilmstrip.tsx'
import { SlateInteractiveLever } from '../components/case-study/SlateInteractiveLever.tsx'
import { Container } from '../components/layout/Container.tsx'
import { Button } from '../components/ui/Button.tsx'
import { ArrowDownIcon, ArrowUpRightIcon, DownloadIcon } from '../components/ui/icons.tsx'
import { Monogram } from '../components/ui/Monogram.tsx'
import { SectionLabel } from '../components/ui/SectionLabel.tsx'
import { StatusPill } from '../components/ui/StatusPill.tsx'
import { links, nav, pages } from '../content/site.ts'
import {
  copyRewrites,
  cutRows,
  designEras,
  lessons,
  onboardingComparison,
  semanticHues,
  slateAssets,
  slateHero,
  slateLinks,
  whatWentWrong,
} from '../content/slateCaseStudy.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import styles from './SlateCaseStudy.module.css'

/**
 * Flagship case study for SLATE (/work/slate).
 * Built inside the Redline design system with real App Store screenshots,
 * launch film, 14-screen onboarding strip, and a live interactive payoff lever.
 */
export default function SlateCaseStudy() {
  usePageMeta(pages.slate)

  return (
    <div id="top" className={styles.page}>
      <header className={styles.header}>
        <Container as="nav" aria-label="Case study navigation" className={styles.nav}>
          <div className={styles.crumb}>
            <Link to={pages.home.path} aria-label={nav.homeLabel} className={styles.homeLink}>
              <Monogram />
            </Link>
            <span aria-hidden="true" className={styles.slash}>
              /
            </span>
            <Link to="/#work" className={styles.backLink}>
              Work
            </Link>
            <span aria-hidden="true" className={styles.slash}>
              /
            </span>
            <span className={styles.current}>SLATE</span>
          </div>

          <div className={styles.navActions}>
            <Button variant="ghost" size="sm" href={slateLinks.appStore} external>
              App Store
              <ArrowUpRightIcon size={14} />
            </Button>
            <Button variant="ghost" size="sm" href={links.resume} external>
              {nav.resume}
              <DownloadIcon size={14} />
            </Button>
          </div>
        </Container>
      </header>

      <main id="main">
        {/* ---------------------------------------------------------- Hero */}
        <section className={styles.hero}>
          <Container>
            <div className={styles.heroMeta}>
              <span className={styles.eyebrow}>{slateHero.eyebrow}</span>
              <StatusPill>{slateHero.status}</StatusPill>
            </div>

            <div className={styles.heroGrid}>
              <div className={styles.heroLead}>
                <h1 className={styles.h1}>
                  {slateHero.title}
                  <span className={styles.period}>.</span>
                </h1>
                <p className={styles.lede}>{slateHero.lede}</p>

                <div className={styles.heroButtons}>
                  <Button variant="primary" size="lg" gap={10} href={slateLinks.appStore} external>
                    See SLATE on the App Store
                    <ArrowUpRightIcon size={16} strokeWidth={2.2} />
                  </Button>
                  <Button variant="ghost" size="lg" gap={10} href="#prototype">
                    Try interactive lever
                    <ArrowDownIcon size={16} strokeWidth={2} />
                  </Button>
                  <Button variant="ghost" size="lg" gap={10} href={slateLinks.website} external>
                    withslate.co
                    <ArrowUpRightIcon size={15} />
                  </Button>
                </div>

                <dl className={styles.facts}>
                  {slateHero.facts.map((fact) => (
                    <div key={fact.term} className={styles.fact}>
                      <dt className={styles.factTerm}>{fact.term}</dt>
                      <dd className={styles.factDetail}>{fact.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <figure className={styles.heroStage}>
                <img
                  src={slateAssets.home}
                  alt="SLATE iOS App Store screen: Your debt, finally in plain sight — total debt of $631.31, 40% lower in 4 weeks"
                  width={508}
                  height={1100}
                  decoding="async"
                  className={styles.heroImg}
                />
                <figcaption className={styles.figcaption}>
                  SLATE live on the App Store (Vellum v8 · November 2026).
                </figcaption>
              </figure>
            </div>

            <div className={styles.highlights} aria-label="Key case study highlights">
              {slateHero.highlights.map((item) => (
                <div key={item.label} className={styles.highlightCard}>
                  <span className={styles.highlightValue}>{item.value}</span>
                  <span className={styles.highlightLabel}>{item.label}</span>
                  <span className={styles.highlightNote}>{item.note}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------- (01) Problem */}
        <section className={styles.section} aria-labelledby="problem">
          <Container>
            <SectionLabel index="(01)" label="The problem" meta="Framing & promise" />
            <div className={styles.split}>
              <div className={styles.prose}>
                <h2 id="problem" className={styles.h2}>
                  Statements hide the cost<span className={styles.period}>.</span>
                </h2>
                <p>
                  A credit card statement tells you the balance and the minimum payment. It does not
                  tell you what holding that balance costs per day, or when you will be finished if
                  you keep paying what you pay now.
                </p>
                <p>
                  SLATE is for people carrying a balance on one to three cards. They usually do not
                  need another budgeting app. They need to see the real cost and have a concrete
                  finish date.
                </p>
                <blockquote className={styles.quote}>
                  “See what your cards really cost, what to pay on each one and when, and the day
                  it’s done.”
                </blockquote>
                <p>
                  That sentence is the whole promise. SLATE never moves money — you keep paying your
                  bank the way you do now.
                </p>
              </div>

              <figure className={styles.mediaCard}>
                <video
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={slateAssets.filmPoster}
                  className={styles.video}
                  aria-label="Clip from SLATE’s launch film showing how a credit card turns a balance into daily interest"
                >
                  <source src={slateAssets.filmVideo} type="video/mp4" />
                </video>
                <figcaption className={styles.figcaption}>
                  From SLATE’s launch film: visualizing how a card turns a balance into daily
                  interest.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* ------------------------------------------- (02) How I worked */}
        <section className={styles.band} aria-labelledby="how">
          <Container>
            <SectionLabel index="(02)" label="Process & AI workflow" meta="Human judgment" />
            <div className={styles.twoCol}>
              <div className={styles.prose}>
                <h2 id="how" className={styles.h2}>
                  How I worked<span className={styles.period}>.</span>
                </h2>
                <p>
                  I worked solo and used AI tools deliberately across the build. Claude Code and
                  Cursor accelerated SwiftUI implementation and ran automated audits against rules I
                  wrote. I used Figma and HTML prototypes to test layouts and studied ~90 fintech
                  onboarding flows to understand industry conventions before deciding which ones to
                  break.
                </p>
              </div>
              <div className={styles.callout}>
                <span className={styles.calloutIndex}>OWNERSHIP</span>
                <p className={styles.calloutLead}>
                  My job was deciding what the product is, what to cut, what each screen says, and
                  what earns the right to ship. Every decision below is one I made and can defend.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* -------------------------------------- (03) Cutting 23 features */}
        <section className={styles.section} aria-labelledby="cut">
          <Container>
            <SectionLabel index="(03)" label="Scope & product judgment" meta="23 features removed" />
            <div className={styles.splitReverse}>
              <div className={styles.prose}>
                <h2 id="cut" className={styles.h2}>
                  Cutting 23 features<span className={styles.period}>.</span>
                </h2>
                <p>
                  By October the app had grown past its purpose. It had six screens answering “what
                  if I pay more”, four ways to detect subscriptions, a budgeting tool, and a monthly
                  report that had never generated a single report.
                </p>
                <p>
                  I judged every screen against one core loop:{' '}
                  <strong>see the debt → see what it costs → have a plan → see progress.</strong>{' '}
                  Anything outside the loop was cut.
                </p>

                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th scope="col">Removed</th>
                        <th scope="col">Why it failed the loop</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cutRows.map((row) => (
                        <tr key={row.removed}>
                          <td className={styles.tdStrong}>{row.removed}</td>
                          <td>{row.why}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  In one release I deleted <strong>23 features</strong>,{' '}
                  <strong>10 of 41 backend functions</strong>, and{' '}
                  <strong>8 database tables</strong>.
                </p>
                <p>
                  One feature earned its way back a week later: a card suggesting calling the bank
                  for a lower APR. Lowering the rate is the one direct lever on interest — so it
                  returned as a plain static card, stripped of success-rate claims the app could not
                  prove.
                </p>
              </div>

              <figure className={styles.mediaCard}>
                <img
                  src={slateAssets.ledgerOct}
                  alt="SLATE home screen in October 2026 before the cut: dense text card, upcoming payments list, and icon tab bar"
                  width={508}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className={styles.shotImg}
                />
                <figcaption className={styles.figcaption}>
                  Home in October (Ledger era) — before the 23-feature cut.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* -------------------------------------------- (04) Onboarding */}
        <section className={styles.section} aria-labelledby="onboarding">
          <Container>
            <SectionLabel index="(04)" label="Onboarding redesign" meta="29 taps → 4 taps" />
            <div className={styles.twoCol}>
              <div className={styles.prose}>
                <h2 id="onboarding" className={styles.h2}>
                  Result first, account last<span className={styles.period}>.</span>
                </h2>
                <p>
                  The first onboarding asked for an account before showing anything. It had five
                  form fields, a notification prompt at launch, and a quiz whose “personalized”
                  screen showed a hardcoded example under “Based on what you told us”.
                </p>
                <p>
                  I rebuilt the flow around one rule for every screen:{' '}
                  <strong>does the answer change a number, a line of copy, or the plan?</strong> If
                  not, the screen was cut.
                </p>
                <p className={styles.mutedNote}>
                  Pattern synthesis across ~90 fintech onboarding screens: YNAB delays account
                  creation until after the plan; Apple Wallet shows live consequences as you type.
                </p>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">Before</th>
                      <th scope="col">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    {onboardingComparison.map((row) => (
                      <tr key={row.before}>
                        <td>{row.before}</td>
                        <td className={styles.tdStrong}>{row.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <OnboardingFilmstrip />
          </Container>
        </section>

        {/* ----------------------------------- (05) Interactive Prototype */}
        <section id="prototype" className={styles.band} aria-labelledby="proto-heading">
          <Container>
            <SectionLabel index="(05)" label="Interactive proof" meta="Live coded prototype" />
            <h2 id="proto-heading" className="sr-only">
              Interactive SLATE payoff lever prototype
            </h2>
            <SlateInteractiveLever />
          </Container>
        </section>

        {/* ------------------------------------- (06) Visual Evolution */}
        <section className={styles.section} aria-labelledby="versions">
          <Container>
            <SectionLabel index="(06)" label="Design system evolution" meta="8 versions · 5 eras" />
            <div className={styles.splitReverse}>
              <div className={styles.prose}>
                <h2 id="versions" className={styles.h2}>
                  Eight versions of the look<span className={styles.period}>.</span>
                </h2>
                <p>
                  The visual system is on its eighth iteration. Each major shift came from testing
                  what the interface was accidentally communicating emotionally.
                </p>

                <ol className={styles.eraList}>
                  {designEras.map((era) => (
                    <li key={era.name} className={styles.eraItem}>
                      <div
                        className={styles.chips}
                        role="img"
                        aria-label={`Palette for ${era.name}: ${era.chips.join(', ')}`}
                      >
                        {era.chips.map((hex) => (
                          <span
                            key={hex}
                            className={styles.swatch}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <div className={styles.eraCopy}>
                        <div className={styles.eraHead}>
                          <span className={styles.eraName}>{era.name}</span>
                          <span className={styles.eraWhen}>{era.when}</span>
                        </div>
                        <p className={styles.eraWhy}>{era.why}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <h3 className={styles.h3}>Three rules survived every version</h3>
                <ul className={styles.list}>
                  <li>The debt figure is never red. Shame is not part of the product.</li>
                  <li>One hero figure per screen.</li>
                  <li>An unknown value shows “—”, never “$0.00”.</li>
                </ul>
              </div>

              <div className={styles.pair}>
                <figure className={styles.mediaCard}>
                  <img
                    src={slateAssets.ledgerOct}
                    alt="SLATE Ledger design from October 2026"
                    width={508}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    className={styles.shotImg}
                  />
                  <figcaption className={styles.figcaption}>Ledger · October 2026</figcaption>
                </figure>
                <figure className={styles.mediaCard}>
                  <img
                    src={slateAssets.planVellum}
                    alt="SLATE Vellum design from November 2026: Debt-free by June 2027 with avalanche payoff curve and payment slider"
                    width={508}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    className={styles.shotImg}
                  />
                  <figcaption className={styles.figcaption}>Vellum · November 2026</figcaption>
                </figure>
              </div>
            </div>
          </Container>
        </section>

        {/* ----------------------------- (07) Semantic Color & A11y */}
        <section className={styles.section} aria-labelledby="hues">
          <Container>
            <SectionLabel
              index="(07)"
              label="Color & automated accessibility"
              meta="3 hues · 316 WCAG checks"
            />
            <div className={styles.split}>
              <div className={styles.prose}>
                <h2 id="hues" className={styles.h2}>
                  Three colours, three meanings<span className={styles.period}>.</span>
                </h2>
                <p>There is never a fourth colour, and they never swap roles.</p>

                <dl className={styles.hueList}>
                  {semanticHues.map((hue) => (
                    <div key={hue.name} className={styles.hueCard}>
                      <span
                        aria-hidden="true"
                        className={styles.hueDot}
                        style={{ backgroundColor: hue.hex }}
                      />
                      <div>
                        <dt className={styles.hueName}>
                          {hue.name} <span className={styles.hueHex}>{hue.hex}</span>
                        </dt>
                        <dd className={styles.hueRole}>{hue.role}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <h3 className={styles.h3}>Accessibility is tested in CI, not checked by eye</h3>
                <p>
                  An automated test recomputes <strong>316 colour pairs</strong> directly from live
                  design tokens, across light and dark themes, enforcing 4.5:1 for body text and
                  3:1 for large text and UI components. Text over the animated gradient is measured
                  at its worst contrast point; if a pair fails, the build fails.
                </p>
                <p>
                  Mint failed on the light gradient, so the payoff date switches to black over the
                  gradient and mint appears only on pure white surfaces. Type scales with iOS
                  Dynamic Type, and all motion halts under Reduce Motion.
                </p>
              </div>

              <figure className={styles.mediaCard}>
                <img
                  src={slateAssets.planA11y}
                  alt="SLATE plan screen: May 2029 rendered in black over the gradient, with progress figures in mint on white cards"
                  width={508}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className={styles.shotImg}
                />
                <figcaption className={styles.figcaption}>
                  Payoff date sits in black over the gradient; Mint appears strictly on white.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* ----------------------------------- (08) Data Integrity */}
        <section className={styles.section} aria-labelledby="proof">
          <Container>
            <SectionLabel index="(08)" label="Trust & data integrity" meta="Single source of math" />
            <div className={styles.splitReverse}>
              <div className={styles.prose}>
                <h2 id="proof" className={styles.h2}>
                  No number without proof<span className={styles.period}>.</span>
                </h2>
                <p>
                  In a debt app, a wrong number changes what someone pays out of their bank account.
                  Internal audits in September and October caught three critical trust bugs:
                </p>
                <ul className={styles.list}>
                  <li>One screen told the user to pay $501 when the true amount was $268.</li>
                  <li>A failed data load left the main balance figure displaying $0.00.</li>
                  <li>A card the bank had not reported yet arrived at $0 and rendered as paid off.</li>
                </ul>

                <h3 className={styles.h3}>The fixes became system-wide UI rules</h3>
                <ul className={styles.list}>
                  <li>Unknown is always “—”. Never $0.00.</li>
                  <li>An estimate explicitly says “estimated”.</li>
                  <li>
                    A figure parsed from an uploaded PDF says “from your statement” — never
                    disguised as live bank data.
                  </li>
                  <li>
                    Every financial figure is computed in one shared engine, so two screens can
                    never disagree.
                  </li>
                </ul>
              </div>

              <figure className={styles.mediaCard}>
                <img
                  src={slateAssets.payoff}
                  alt="SLATE payoff screen showing January 2032 captioned From what you entered, at what you pay now"
                  width={508}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className={styles.shotImg}
                />
                <figcaption className={styles.figcaption}>
                  Every number names its source: “From what you entered · at what you pay now”.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* --------------------------------------- (09) UX Writing */}
        <section className={styles.section} aria-labelledby="words">
          <Container>
            <SectionLabel index="(09)" label="UX writing & claims audit" meta="50+ verified claims" />
            <div className={styles.split}>
              <div className={styles.prose}>
                <h2 id="words" className={styles.h2}>
                  Rewriting the words<span className={styles.period}>.</span>
                </h2>
                <p>I put an early build in front of someone and watched their immediate reaction:</p>
                <blockquote className={styles.quote}>
                  “It tells you how credit card debt works, but not how it will save you money. Do I
                  make my payments through the app?”
                </blockquote>
                <p>
                  One conversation is not a full research study, but the confusion was real and the
                  interface copy caused it. I rewrote the product copy end to end.
                </p>

                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th scope="col">Before</th>
                        <th scope="col">After</th>
                      </tr>
                    </thead>
                    <tbody>
                      {copyRewrites.map((row) => (
                        <tr key={row.before}>
                          <td>{row.before}</td>
                          <td className={styles.tdStrong}>{row.after}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  “Pay Now” implies SLATE processes payments — it does not. The saving comes from
                  how the user pays their bank, never from SLATE. Every product claim now maps to a
                  row in a 50+ entry claims table linked to the code that backs it.
                </p>
              </div>

              <figure className={styles.mediaCard}>
                <img
                  src={slateAssets.paywall}
                  alt="SLATE Pro paywall after copy rewrite: Understand your cards. Keep more from the bank. Annual $69.99, Monthly $9.99, Try free for 2 weeks, Continue with Free"
                  width={508}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className={styles.shotImg}
                />
                <figcaption className={styles.figcaption}>
                  The paywall after the rewrite. “Continue with Free” stays clear and unhidden.
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* ------------------------ (10) What went wrong & Lessons */}
        <section className={styles.band} aria-labelledby="wrong">
          <Container>
            <SectionLabel
              index="(10)"
              label="Failures, status & next steps"
              meta="Honest retrospective"
            />

            <div className={styles.retroGrid}>
              <div className={styles.prose}>
                <h2 id="wrong" className={styles.h2}>
                  What went wrong<span className={styles.period}>.</span>
                </h2>
                <div className={styles.incidentList}>
                  {whatWentWrong.map((item) => (
                    <div key={item.title} className={styles.incident}>
                      <h3 className={styles.h3}>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.prose}>
                <h2 id="stands" className={styles.h2}>
                  Where it stands<span className={styles.period}>.</span>
                </h2>
                <p>
                  SLATE shipped to the App Store in fall 2026. It is early — there are too few live
                  accounts to quote statistically meaningful conversion numbers, so I am not
                  inflating early metrics.
                </p>

                <h3 className={styles.h3}>Next up</h3>
                <ol className={styles.orderedList}>
                  <li>
                    Run 5 moderated usability sessions with people carrying credit card debt,
                    testing the 4-tap onboarding and Plaid vs. PDF statement upload flow.
                  </li>
                  <li>
                    Instrument and measure onboarding step-by-step drop-off once real user volume
                    reaches sample size.
                  </li>
                </ol>

                <h3 className={styles.h3}>What I learned</h3>
                <ul className={styles.list}>
                  {lessons.map((lesson) => (
                    <li key={lesson}>{lesson}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* -------------------------------------------- Next / CTA */}
        <section className={styles.closing}>
          <Container>
            <div className={styles.closingCard}>
              <div className={styles.closingCopy}>
                <span className={styles.eyebrow}>Next steps</span>
                <h2 className={styles.closingTitle}>
                  Want to walk through SLATE live<span className={styles.period}>?</span>
                </h2>
                <p className={styles.closingBody}>
                  I’m open to Product Designer, UI/UX, and Design Engineer roles for 2027 (Salt Lake
                  City hybrid or remote). Happy to walk through the Figma files, SwiftUI code, or
                  design tokens in an interview.
                </p>
              </div>
              <div className={styles.closingActions}>
                <Button
                  variant="primary"
                  size="lg"
                  gap={10}
                  href="mailto:konteysimpore@gmail.com?subject=SLATE%20case%20study"
                >
                  Email Christian
                  <ArrowUpRightIcon size={16} strokeWidth={2.2} />
                </Button>
                <Button variant="ghost" size="lg" href={links.resume} external>
                  View résumé
                  <DownloadIcon size={15} />
                </Button>
                <Button variant="ghost" size="lg" href={pages.system.path}>
                  Explore Redline System
                </Button>
                <Button variant="ghost" size="lg" href={pages.home.path}>
                  Back to homepage
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className={styles.footer}>
        <Container className={styles.footerInner}>
          <span>© 2026 Christian Simpore</span>
          <Link to={pages.home.path} className={styles.footerLink}>
            Back to all work
          </Link>
          <a href="#top" className={styles.footerLink}>
            Back to top ↑
          </a>
        </Container>
      </footer>
    </div>
  )
}
