import { marquee } from '../../content/site.ts'
import { cx } from '../../lib/cx.ts'
import styles from './Marquee.module.css'

function Group() {
  return (
    <div className={styles.group}>
      {marquee.map((word, i) => (
        // Each word is followed by a Redline cross, including the last, so the loop has no seam.
        <Word key={word} muted={i % 2 === 1}>
          {word}
        </Word>
      ))}
    </div>
  )
}

function Word({ muted, children }: { muted: boolean; children: string }) {
  return (
    <>
      <span className={muted ? styles.muted : undefined}>{children}</span>
      <svg className={styles.cross} width="14" height="14" viewBox="0 0 14 14">
        <path d="M7 0v14M0 7h14" strokeWidth="1.5" />
      </svg>
    </>
  )
}

/**
 * The capability ticker between the hero and the work.
 *
 * Two identical groups sit side by side and the track slides left by half
 * its width, so the second group lands exactly where the first began. The
 * whole strip is decorative and hidden from assistive tech: the same
 * capabilities are listed as real text in the About section. It stops under
 * prefers-reduced-motion (the `rl-marquee` rule in base.css).
 */
export function Marquee() {
  return (
    <div aria-hidden="true" className={styles.marquee}>
      <div className={cx('rl-marquee', styles.track)}>
        <Group />
        <Group />
      </div>
    </div>
  )
}
