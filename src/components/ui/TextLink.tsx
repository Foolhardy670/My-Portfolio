import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './TextLink.module.css'

interface TextLinkProps extends Omit<ComponentProps<'a'>, 'target' | 'rel'> {
  href: string
  /** Opens in a new tab with rel="noopener". */
  external?: boolean
  /**
   * default: 15px with a hidden underline that appears on hover.
   * display: the large contact link with a 2px Redline underline.
   */
  size?: 'default' | 'display'
  /** Shows the bone underline at rest. Used by the design-system specimen. */
  underline?: boolean
}

/** An inline link with an underline that responds to hover. */
export function TextLink({
  external,
  size = 'default',
  underline = false,
  className,
  children,
  ...rest
}: TextLinkProps) {
  return (
    <a
      {...rest}
      className={cx(styles.link, styles[size], underline && styles.underline, className)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      {children}
    </a>
  )
}
