import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './SpecTag.module.css'

export type SpecTagSize = 'default' | 'mini' | 'note'

interface SpecTagProps {
  /**
   * default: 11px caps, the tag on dimension lines.
   * mini: 9.5px, for marks inside a phone screen.
   * note: 10px, may wrap onto more than one line.
   */
  size?: SpecTagSize
  /** Mini only: 4px side padding instead of 5px, for one- or two-character tags. */
  tight?: boolean
  className?: string
  children: ReactNode
}

/** The Redline label that names a measurement. Text on it is always ink. */
export function SpecTag({ size = 'default', tight = false, className, children }: SpecTagProps) {
  return (
    <span className={cx(styles.tag, styles[size], tight && styles.tight, className)}>
      {children}
    </span>
  )
}
