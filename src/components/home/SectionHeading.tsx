import { Fragment } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  /**
   * The h2, one entry per line. The last line gets the Redline period.
   * A single entry renders on one line.
   */
  lines: readonly string[]
  intro: string
  /** Maximum width of the intro in px. The design uses 440 for Work and 420 for Principles. */
  introWidth: 440 | 420
}

/** The display title of a section with its intro paragraph set beside it. */
export function SectionHeading({ lines, intro, introWidth }: SectionHeadingProps) {
  const last = lines.length - 1

  return (
    <div className={styles.heading}>
      <h2 className={styles.title}>
        {lines.length === 1 ? (
          <>
            {lines[0]}
            <span className={styles.period}>.</span>
          </>
        ) : (
          lines.map((line, i) => (
            <Fragment key={line}>
              {/* A real space between lines: invisible between blocks, but it keeps
                  the heading from being read out as one word. */}
              {i > 0 && ' '}
              <span className={styles.line}>
                {line}
                {i === last && <span className={styles.period}>.</span>}
              </span>
            </Fragment>
          ))
        )}
      </h2>
      <p className={cx(styles.intro, introWidth === 440 ? styles.intro440 : styles.intro420)}>
        {intro}
      </p>
    </div>
  )
}
