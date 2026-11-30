import { cx } from '../../lib/cx.ts'
import styles from './FrameLabel.module.css'

interface FrameLabelProps {
  /** Screen name, e.g. "True cost". */
  title: string
  /** Artboard size, e.g. "390 × 844". */
  dimensions: string
  /** `sm` is the smaller form shown on the design-system sheet. */
  size?: 'default' | 'sm'
  className?: string
}

/**
 * Names a screen like an artboard: glyph, title, size.
 *
 * Not part of the annotation layer. It takes up space in the layout, so it
 * stays at every width and ignores SHOW_ANNOTATIONS. Its parent carries the
 * aria-hidden.
 */
export function FrameLabel({ title, dimensions, size = 'default', className }: FrameLabelProps) {
  if (size === 'sm') {
    return (
      <span className={cx(styles.label, styles.sm, className)}>
        <span className={styles.glyph}>◆</span>
        {title}
        <span className={styles.dimensions}>{dimensions}</span>
      </span>
    )
  }

  return (
    <div className={cx(styles.label, className)}>
      <span className={styles.glyph}>◆</span>
      <span>{title}</span>
      <span className={styles.dimensions}>{dimensions}</span>
    </div>
  )
}
