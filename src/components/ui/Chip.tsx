import type { ReactNode } from 'react'
import styles from './Chip.module.css'

/** A tool chip: one skill or technology in the About lists. */
export function Chip({ children }: { children: ReactNode }) {
  return <span className={styles.chip}>{children}</span>
}
