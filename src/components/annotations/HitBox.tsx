import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import { isRendered, layerClass, layerHidden, type LayerProps } from './layer.ts'
import { SpecTag } from './SpecTag.tsx'
import styles from './HitBox.module.css'

interface HitBoxProps extends LayerProps {
  /** Mini tag on the box edge. Leave out for a bare outline. */
  label?: ReactNode
  /** Supplies the inset and the corner radius. The parent must be positioned. */
  className?: string
  /** Supplies the tag's offsets from the box. */
  tagClassName?: string
}

/** A dashed Redline outline around a target, with an optional mini tag on its edge. */
export function HitBox({ label, specimen, className, tagClassName }: HitBoxProps) {
  if (!isRendered(specimen)) return null

  return (
    <span
      aria-hidden={layerHidden(specimen)}
      className={cx(layerClass(specimen), styles.box, className)}
    >
      {label != null && (
        <SpecTag size="mini" className={cx(styles.tag, tagClassName)}>
          {label}
        </SpecTag>
      )}
    </span>
  )
}
