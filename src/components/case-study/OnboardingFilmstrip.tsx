import { useRef } from 'react'
import { firstRunSteps } from '../../content/slateCaseStudy.ts'
import { cx } from '../../lib/cx.ts'
import styles from './OnboardingFilmstrip.module.css'

/**
 * Horizontally scrollable 14-screen filmstrip of SLATE's actual first-run
 * onboarding, highlighting Tap 4 (first personal number) and Step 13 (account last).
 */
export function OnboardingFilmstrip() {
  const trackRef = useRef<HTMLOListElement>(null)

  function scrollByCard(direction: -1 | 1) {
    trackRef.current?.scrollBy({ left: direction * 280, behavior: 'smooth' })
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <div className={styles.barCopy}>
          <span className={styles.kicker}>Full first-run flow · 14 live screens</span>
          <p className={styles.hint}>Scroll horizontally or step through every screen in order.</p>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll onboarding screens left"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => scrollByCard(1)}
            aria-label="Scroll onboarding screens right"
          >
            →
          </button>
        </div>
      </div>

      <ol ref={trackRef} className={styles.strip} aria-label="SLATE 14-screen onboarding flow">
        {firstRunSteps.map((item) => (
          <li key={item.step} className={cx(styles.card, item.milestone && styles.milestoneCard)}>
            <div className={styles.cardTop}>
              <span className={styles.stepNum}>{item.step}</span>
              {item.milestone && <span className={styles.badge}>{item.milestone}</span>}
            </div>
            <div className={styles.frame}>
              <img
                src={item.src}
                alt={`SLATE onboarding step ${item.step}: ${item.name}`}
                width={351}
                height={760}
                loading="lazy"
                decoding="async"
                className={styles.img}
              />
            </div>
            <div className={styles.meta}>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.note}>{item.note}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
