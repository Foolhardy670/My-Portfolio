import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import { isRendered, layerClass, layerHidden, type LayerProps } from './layer.ts'
import { SpecTag, type SpecTagSize } from './SpecTag.tsx'
import styles from './Dimension.module.css'

interface DimensionProps extends LayerProps {
  /** vertical: a 9px-wide line with end ticks, tag beside. horizontal: a 9px-tall line, tag on it. */
  orientation: 'vertical' | 'horizontal'
  /** Tag text. Leave out for a bare line. */
  label?: ReactNode
  /**
   * Where the tag sits.
   * vertical: `start` (before the line) or `end` (after it).
   * horizontal: `center` (riding the line) or `above` (floating 12px over it).
   */
  labelPlacement?: 'start' | 'end' | 'center' | 'above'
  tagSize?: SpecTagSize
  tagTight?: boolean
  /**
   * Position and length come from the caller: `position`, the offsets, and
   * `height` (vertical) or `width` (horizontal). This component sets none
   * of them, so a caller's class never has to fight it.
   */
  className?: string
}

/** A dimension line: 1px rule, 9px end ticks, optional spec tag. */
export function Dimension({
  orientation,
  label,
  labelPlacement,
  tagSize,
  tagTight,
  specimen,
  className,
}: DimensionProps) {
  if (!isRendered(specimen)) return null

  if (orientation === 'vertical') {
    const tag = label != null && (
      <SpecTag size={tagSize} tight={tagTight}>
        {label}
      </SpecTag>
    )
    const placement = labelPlacement ?? 'end'
    return (
      <span
        aria-hidden={layerHidden(specimen)}
        className={cx(layerClass(specimen), styles.reset, styles.vertical, className)}
      >
        {placement === 'start' && tag}
        <span className={styles.verticalLine} />
        {placement === 'end' && tag}
      </span>
    )
  }

  return (
    <span
      aria-hidden={layerHidden(specimen)}
      className={cx(layerClass(specimen), styles.reset, styles.horizontal, className)}
    >
      {label != null && (
        <SpecTag
          size={tagSize}
          tight={tagTight}
          className={labelPlacement === 'above' ? styles.tagAbove : styles.tagCenter}
        >
          {label}
        </SpecTag>
      )}
    </span>
  )
}
