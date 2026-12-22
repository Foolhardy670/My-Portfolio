import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx.ts'
import styles from './Button.module.css'

interface BaseProps {
  /** primary: Redline fill. ghost: hairline border. */
  variant: 'primary' | 'ghost'
  /** sm 44px (nav), md 48px, lg 52px (hero). */
  size?: 'sm' | 'md' | 'lg'
  /** Space between label and icon. The design uses both 8 and 10. */
  gap?: 8 | 10
  /**
   * Pins the button in a state for the design-system sheet. A pinned button
   * shows that state permanently and does not react to a real hover.
   */
  state?: 'hover' | 'focus'
  className?: string
  children: ReactNode
}

type LinkProps = BaseProps & {
  href: string
  /** Opens in a new tab with rel="noopener". */
  external?: boolean
} & Omit<ComponentProps<'a'>, keyof BaseProps | 'href' | 'target' | 'rel'>

type NativeProps = BaseProps & {
  href?: undefined
  external?: undefined
} & Omit<ComponentProps<'button'>, keyof BaseProps | 'type'>

export type ButtonProps = LinkProps | NativeProps

/**
 * The pill control. Renders an <a> when given `href`, otherwise a real
 * <button type="button">.
 */
export function Button(props: ButtonProps) {
  const { variant, size = 'md', gap = 8, state, className, children, ...rest } = props

  const classes = cx(
    styles.button,
    styles[variant],
    styles[size],
    gap === 10 ? styles.gap10 : styles.gap8,
    state && styles.pinned,
    state === 'hover' && styles.isHover,
    state === 'focus' && styles.isFocus,
    className,
  )

  if (rest.href !== undefined) {
    const { external, href, ...anchor } = rest
    if (!external && href.startsWith('/') && !href.endsWith('.pdf')) {
      return (
        <Link {...anchor} to={href} className={classes}>
          {children}
        </Link>
      )
    }
    return (
      <a
        {...anchor}
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener' : undefined}
      >
        {children}
      </a>
    )
  }

  const { href: _href, external: _external, ...native } = rest
  return (
    <button {...native} type="button" className={cx(classes, styles.native)}>
      {children}
    </button>
  )
}
