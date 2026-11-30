import { site } from '../../content/site.ts'
import styles from './Monogram.module.css'

/**
 * The [KCS] mark: bone letters in Redline brackets.
 *
 * Renders the three spans only. The parent sets the type (size, weight,
 * tracking) and, where the mark is a link, the anchor around it.
 */
export function Monogram() {
  return (
    <>
      <span className={styles.bracket}>[</span>
      <span className={styles.letters}>{site.monogram}</span>
      <span className={styles.bracket}>]</span>
    </>
  )
}
