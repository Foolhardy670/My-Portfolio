import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import { isRendered, layerClass } from '../annotations/layer.ts'
import { SpecTag } from '../annotations/SpecTag.tsx'
import { PhoneFrame } from './PhoneFrame.tsx'
import s from './LuminPreview.module.css'

/** Stage background for the Lumin card. */
export const luminStage = s.stage

function Moment({ index, name, note, children }: { index: string; name: string; note: string; children: ReactNode }) {
  return (
    <div className={s.moment}>
      <span className={s.momentIndex}>{index}</span>
      <div className={s.momentText}>
        <span className={s.momentName}>{name}</span>
        <span className={s.momentNote}>{note}</span>
      </div>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#B9B6CC"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  )
}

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
 * Lumin: the Today screen, with the morning verse and the day's other
 * three moments. A drawn mock-up, hidden from assistive tech.
 *
 * It carries one redline annotation, a note with a leader line pointing at
 * the list, which belongs to the annotation layer like the others.
 */
export function LuminPreview() {
  return (
    <>
      {isRendered() && (
        <span aria-hidden="true" className={cx(layerClass(), s.note)}>
          <span className={s.noteLeader} />
          <SpecTag size="note">
            No streaks, no counts
            <br />— by design
          </SpecTag>
        </span>
      )}

      <PhoneFrame size="md" aria-hidden="true" className={s.phone} screenClassName={s.screen}>
        <div className={s.header}>
          <span className={s.title}>Today</span>
          <span className={s.when}>Sunday morning</span>
        </div>

        <div className={s.anchor}>
          <span className={s.anchorLabel}>
            <span className={s.anchorDot} />
            01 · Morning Anchor
          </span>
          <span className={s.verse}>“Be still, and know that I am God.”</span>
          <span className={s.reference}>Psalm 46:10 · carry it into the day</span>
        </div>

        <div className={s.moments}>
          <Moment index="02" name="Midday" note="A thirty-second pause">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </Moment>
          <Moment index="03" name="Evening Reflection" note="Look back, without a score">
            <path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M5 10l1.5 1.5M19 10l-1.5 1.5" />
          </Moment>
          <Moment index="04" name="Night" note="Rest. Nothing asked.">
            <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
          </Moment>
        </div>

        <div className={s.tabs}>
          <Tab active label="Today">
            <path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 6v4" />
          </Tab>
          <Tab label="Prayer">
            <path d="M6 21V4h12v17M3 21h18" />
            <path d="M14.5 12.5h.01" />
          </Tab>
          <Tab label="Explore">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.5 8.5l-2 5-5 2 2-5z" />
          </Tab>
          <Tab label="You">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
          </Tab>
        </div>
      </PhoneFrame>
    </>
  )
}
