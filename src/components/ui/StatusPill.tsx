import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './StatusPill.module.css'

interface StatusDotProps {
  /** Diameter in px: 7 in the nav, 6 inside a pill. */
  size: 6 | 7
  /** Adds the expanding mint ring. Stops under reduced motion. */
  pulse?: boolean
}

/** The mint status dot. Mint means status only: open to roles, live, shipped. */
export function StatusDot({ size, pulse = true }: StatusDotProps) {
  return (
    <span
      className={cx(pulse && 'rl-pulse', styles.dot, size === 7 ? styles.dot7 : styles.dot6)}
    />
  )
}

interface StatusPillProps {
  /** The pulse is on for the homepage and off for the design-system specimen. */
  pulse?: boolean
  children: ReactNode
}

/** A bordered mint pill with a status dot, e.g. "Live on the App Store". */
export function StatusPill({ pulse = true, children }: StatusPillProps) {
  return (
    <span className={styles.pill}>
      <StatusDot size={6} pulse={pulse} />
      {children}
    </span>
  )
}
