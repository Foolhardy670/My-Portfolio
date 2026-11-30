import { SHOW_ANNOTATIONS } from '../../config.ts'
import styles from './ColumnGuides.module.css'

const COLUMNS = 12

/**
 * The 12-column guide overlay behind the hero. Fills its positioned parent
 * top to bottom, inset by the page gutter.
 *
 * Unlike the other annotations it stays visible at every width, as it does
 * in the design reference. SHOW_ANNOTATIONS still switches it off.
 */
export function ColumnGuides() {
  if (!SHOW_ANNOTATIONS) return null

  return (
    <div aria-hidden="true" className={styles.guides}>
      {Array.from({ length: COLUMNS }, (_, i) => (
        <div key={i} className={styles.column} />
      ))}
    </div>
  )
}
