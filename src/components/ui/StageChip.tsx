import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './StageChip.module.css'

interface StageChipProps {
  /**
   * Colourway, chosen by what the chip sits on.
   * ink: an ink stage (SLATE). dark: a light stage (FitFuel, Task Manager).
   * tint: a tinted dark stage (Lumin).
   * Leave it out and pass `className` when the colours belong to a project
   * palette (Budget Tracker).
   */
  tone?: 'ink' | 'dark' | 'tint'
  /**
   * featured: pinned 18px from the stage corner.
   * card: pinned 16px from the corner, above the preview.
   * inline: in the normal flow, for the design-system sheet.
   */
  placement?: 'featured' | 'card' | 'inline'
  className?: string
  children: ReactNode
}

/** The small mono label in the corner of a project stage, e.g. "Shipped · iOS". */
export function StageChip({ tone, placement = 'card', className, children }: StageChipProps) {
  return (
    <span
      className={cx(
        styles.chip,
        placement !== 'inline' && styles[placement],
        tone && styles[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
