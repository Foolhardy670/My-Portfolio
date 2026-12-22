import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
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
  href,
  external,
  size = 'default',
  underline = false,
  className,
  children,
  ...rest
}: TextLinkProps) {
  const classes = cx(styles.link, styles[size], underline && styles.underline, className)

  if (!external && href.startsWith('/')) {
    return (
      <Link {...rest} to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a
      {...rest}
      href={href}
      className={classes}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
    >
      {children}
    </a>
  )
}
