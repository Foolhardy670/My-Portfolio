import { cx } from '../../lib/cx.ts'
import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  /** The bracketed index, e.g. "(01)" or "(A)". Shown in Redline. */
  index: string
  /** Section name, e.g. "Work". */
  label: string
  /** Right-hand note, e.g. "05 projects". */
  meta: string
  className?: string
}

/** The mono strip that opens a section: index, name, a hairline, a note. */
export function SectionLabel({ index, label, meta, className }: SectionLabelProps) {
  return (
    <div className={cx(styles.label, className)}>
      <span className={styles.index}>{index}</span>
      <span>{label}</span>
      <span aria-hidden="true" className={styles.rule} />
      <span>{meta}</span>
    </div>
  )
}
