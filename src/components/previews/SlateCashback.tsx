import type { ReactNode } from 'react'
import { slate } from '../../content/site.ts'
import { cx } from '../../lib/cx.ts'
import { FrameLabel } from '../annotations/FrameLabel.tsx'
import { PhoneFrame } from './PhoneFrame.tsx'
import s from './slate.module.css'

function Tab({ active = false, label, children }: { active?: boolean; label: string; children: ReactNode }) {
  return (
    <span className={cx(s.tab, active && s.tabActive)}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
      {label}
    </span>
  )
}

/**
 * SLATE, Cashback check: rewards earned against interest paid.
 * A drawn mock-up, hidden from assistive tech.
 */
export function SlateCashback({ className }: { className?: string }) {
  const frame = slate.frames.cashback

  return (
    <div aria-hidden="true" className={cx(s.column, className)}>
      <FrameLabel title={frame.title} dimensions={frame.dimensions} />
      <PhoneFrame screenClassName={cx(s.screen, s.cashbackScreen)}>
        <div className={s.heading}>
          <span className={s.label}>Last 12 months</span>
          <span className={s.headingTitle}>Cashback check</span>
        </div>

        <div className={s.compare}>
          <div className={s.compareRow}>
            <div className={s.compareHeader}>
              <span className={s.compareLabel}>Rewards earned</span>
              <span className={s.compareEarned}>+$86</span>
            </div>
            <div className={s.bar}>
              <div className={s.barEarned} />
            </div>
          </div>
          <div className={s.compareRow}>
            <div className={s.compareHeader}>
              <span className={s.compareLabel}>Interest paid</span>
              <span className={s.comparePaid}>−$412</span>
            </div>
            <div className={s.bar}>
              <div className={s.barPaid} />
            </div>
          </div>
        </div>

        <div className={s.net}>
          <span className={s.labelOnDark}>Net result</span>
          <span className={s.netValue}>−$326</span>
          <span className={s.netNote}>
            Your rewards aren’t rewards yet. Pay the balance down first — the math flips at $0.
          </span>
        </div>

        <div className={s.reassure}>
          <svg
            className={s.reassureIcon}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#16171A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l7 3v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6l7-3z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span>Not your fault. Cards are designed to make carrying a balance feel normal.</span>
        </div>

        <div className={s.tabs}>
          <Tab active label="Home">
            <path d="M4 11l8-7 8 7v9H4z" />
          </Tab>
          <Tab label="Plan">
            <path d="M4 19l5-6 4 3 7-9" />
          </Tab>
          <Tab label="Coach">
            <path d="M5 5h14v10H9l-4 4z" />
          </Tab>
          <Tab label="You">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
          </Tab>
        </div>
      </PhoneFrame>
    </div>
  )
}
