import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './PhoneFrame.module.css'

interface PhoneFrameProps extends ComponentProps<'div'> {
  /** lg: 276×580 (SLATE). md: 264×560 with a slightly deeper shadow (Lumin). */
  size?: 'lg' | 'md'
  /**
   * Styles the screen inside the bezel: background, text colour, padding,
   * and overflow. Those belong to each app, so they come from its preview.
   */
  screenClassName?: string
}

/**
 * A phone: 8px bezel, 46px outer radius, 38px screen radius, and the one
 * shadow the system allows. Carries `rl-lift`, so it rises 8px when the
 * project card around it is hovered.
 *
 * Mock-ups are decorative. The caller sets aria-hidden on this frame or on
 * a wrapper around it, and gives the figure a visually hidden caption.
 */
export function PhoneFrame({
  size = 'lg',
  screenClassName,
  className,
  children,
  ...rest
}: PhoneFrameProps) {
  return (
    <div {...rest} className={cx('rl-lift', styles.bezel, styles[size], className)}>
      <div className={cx(styles.screen, screenClassName)}>{children}</div>
    </div>
  )
}
