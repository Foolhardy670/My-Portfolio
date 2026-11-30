import type { ReactNode } from 'react'
import type { SystemSectionCopy } from '../../content/system.ts'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import styles from './SystemSection.module.css'

interface SystemSectionProps {
  copy: SystemSectionCopy
  children: ReactNode
}

/**
 * One lettered section of the design-system sheet: the mono label strip,
 * then (when the section has them) a display title with an intro beside it.
 */
export function SystemSection({ copy, children }: SystemSectionProps) {
  return (
    <section className={styles.section}>
      <SectionLabel index={copy.index} label={copy.label} meta={copy.meta} />
      {copy.title && (
        <div className={styles.header}>
          <h2 className={styles.title}>{copy.title}</h2>
          {copy.intro && <p className={styles.intro}>{copy.intro}</p>}
        </div>
      )}
      {children}
    </section>
  )
}
