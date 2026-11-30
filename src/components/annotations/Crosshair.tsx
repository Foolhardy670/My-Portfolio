import { cx } from '../../lib/cx.ts'
import styles from './Crosshair.module.css'

interface CrosshairProps {
  /** Which corner of the positioned parent the mark is pinned to. */
  corner?: 'tl' | 'tr' | 'bl' | 'br'
  className?: string
}

/**
 * A 13px registration mark for rule starts and frame corners.
 *
 * It sits 7px outside its corner by default, which centres it on a 1px
 * edge. To move it, set `--cross-offset` on the mark or any ancestor
 * (the portrait frame uses 20px to bring its marks inside).
 *
 * Not part of the annotation layer: it stays at every width and ignores
 * SHOW_ANNOTATIONS.
 */
export function Crosshair({ corner = 'tl', className }: CrosshairProps) {
  return <span aria-hidden="true" className={cx(styles.mark, styles[corner], className)} />
}
