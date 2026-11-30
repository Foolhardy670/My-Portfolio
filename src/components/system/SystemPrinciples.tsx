import { principles } from '../../content/system.ts'
import { Principle } from '../ui/Principle.tsx'
import styles from './SystemPrinciples.module.css'

/**
 * R/01 to R/03: the three rules the system is built on. They sit directly
 * under the h1, so each title is an h2 (an h3 in the design, which skips a level).
 */
export function SystemPrinciples() {
  return (
    <div className={styles.grid}>
      {principles.map((item) => (
        <Principle key={item.index} size="sm" heading="h2" {...item} />
      ))}
    </div>
  )
}
