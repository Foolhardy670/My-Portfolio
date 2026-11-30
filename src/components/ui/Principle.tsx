import { cx } from '../../lib/cx.ts'
import { Crosshair } from '../annotations/Crosshair.tsx'
import styles from './Principle.module.css'

interface PrincipleProps {
  /** The mono index, e.g. "P/01" or "R/02". */
  index: string
  title: string
  body: string
  /** md: the homepage. sm: the tighter form on the design-system sheet. */
  size?: 'md' | 'sm'
  /**
   * The title's heading level, one below the heading it sits under. It
   * changes the outline only: the styles are the same for both.
   */
  heading?: 'h2' | 'h3'
}

/**
 * One rule: a hairline with a Redline registration mark at its start,
 * then an index, a title and a sentence or two.
 */
export function Principle({ index, title, body, size = 'md', heading: Heading = 'h3' }: PrincipleProps) {
  return (
    <div className={cx(styles.item, styles[size])}>
      <Crosshair />
      <span className={styles.index}>{index}</span>
      <Heading className={styles.title}>{title}</Heading>
      <p className={styles.body}>{body}</p>
    </div>
  )
}
