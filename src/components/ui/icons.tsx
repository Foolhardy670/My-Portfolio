import type { ReactNode } from 'react'

/**
 * The stroke icons the frame reuses. Paths are copied from the design
 * reference. Icons that appear only inside a project preview live in that
 * preview's own file.
 *
 * Size and stroke width vary by where the icon sits, so both are required
 * to be chosen at the call site rather than defaulted away.
 */
export interface IconProps {
  /** Rendered width and height in px. */
  size: number
  strokeWidth?: number
  className?: string
}

function StrokeIcon({
  size,
  strokeWidth = 2,
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function DownloadIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 4v11" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </StrokeIcon>
  )
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 5v14" />
      <path d="M19 12l-7 7-7-7" />
    </StrokeIcon>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </StrokeIcon>
  )
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </StrokeIcon>
  )
}
