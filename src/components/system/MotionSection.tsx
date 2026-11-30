import { motion, motionSection } from '../../content/system.ts'
import { cx } from '../../lib/cx.ts'
import { SystemSection } from './SystemSection.tsx'
import styles from './MotionSection.module.css'

/** (E) Motion: the one easing curve and the three durations. */
export function MotionSection() {
  const { curve } = motion

  return (
    <SystemSection copy={motionSection}>
      <div className={styles.grid}>
        <div className={styles.card}>
          {/*
            The curve is --ease drawn to scale: the plot runs from (10, 100) to
            (110, 10), so cubic-bezier(.2, .7, .1, 1) puts its handles at
            (30, 37) and (20, 10).
          */}
          <svg
            width="100%"
            height="110"
            viewBox="0 0 120 110"
            preserveAspectRatio="xMinYMid meet"
            role="img"
            aria-label={curve.description}
          >
            <path className={styles.axis} d="M10 100 L110 100 M10 100 L10 10" strokeWidth="1" fill="none" />
            <path className={styles.curve} d="M10 100 C30 37, 20 10, 110 10" strokeWidth="2" fill="none" />
            <circle className={styles.point} cx="10" cy="100" r="3" />
            <circle className={styles.point} cx="110" cy="10" r="3" />
          </svg>
          <div className={styles.text}>
            <span className={styles.name}>{curve.name}</span>
            <span className={styles.value}>{curve.value}</span>
          </div>
        </div>

        {motion.durations.map((duration) => (
          <div key={duration.name} className={cx(styles.card, styles.spread)}>
            <span className={styles.figure}>
              {duration.value}
              <span className={styles.unit}>{motion.unit}</span>
            </span>
            <div className={styles.text}>
              <span className={styles.name}>{duration.name}</span>
              <span className={styles.note}>{duration.note}</span>
            </div>
          </div>
        ))}
      </div>
    </SystemSection>
  )
}
