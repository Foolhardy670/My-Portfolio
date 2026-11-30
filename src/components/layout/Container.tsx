import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Container.module.css'

interface ContainerProps {
  /** The element to render. */
  as?: 'div' | 'nav'
  className?: string
  children: ReactNode
  'aria-label'?: string
}

/**
 * The page container: 1440px wide at most, centred, with the page gutter on
 * each side.
 *
 * It sets only the horizontal padding. A caller that needs vertical padding
 * adds `padding-top` and `padding-bottom` in its own class, never the
 * `padding` shorthand, so the two classes cannot override each other.
 */
export function Container({ as: Tag = 'div', className, children, ...rest }: ContainerProps) {
  return (
    <Tag {...rest} className={cx(styles.container, className)}>
      {children}
    </Tag>
  )
}
