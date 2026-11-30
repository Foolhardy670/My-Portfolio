import { cx } from '../../lib/cx.ts'
import { isRendered, layerClass, layerHidden, type LayerProps } from './layer.ts'
import styles from './CursorFlag.module.css'

interface CursorFlagProps extends LayerProps {
  /** The name on the flag. */
  name: string
  /** Supplies the position. */
  className?: string
}

/** A multiplayer-style cursor with a name flag. Once per page, in the hero. */
export function CursorFlag({ name, specimen, className }: CursorFlagProps) {
  if (!isRendered(specimen)) return null

  return (
    <span
      aria-hidden={layerHidden(specimen)}
      className={cx(layerClass(specimen), styles.flag, className)}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          className={styles.arrow}
          d="M4 2.5l15.5 8.2-6.9 1.6-3.3 6.4L4 2.5z"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.name}>{name}</span>
    </span>
  )
}
