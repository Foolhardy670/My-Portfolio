import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import s from './TaskBoardPreview.module.css'

/** Stage background for the Task Manager card. */
export const taskBoardStage = s.stage

type Area = 'ux' | 'frontend' | 'api'

const AREA: Record<Area, { label: string; className: string }> = {
  ux: { label: 'UX', className: s.tagUx },
  frontend: { label: 'Front-end', className: s.tagFrontend },
  api: { label: 'API', className: s.tagApi },
}

function Tag({ area, alone = true }: { area: Area; alone?: boolean }) {
  return <span className={cx(s.tag, alone && s.tagAlone, AREA[area].className)}>{AREA[area].label}</span>
}

function Column({ name, count, children }: { name: string; count: number; children: ReactNode }) {
  return (
    <div className={s.column}>
      <div className={s.columnHeader}>
        <span className={s.columnName}>{name}</span>
        <span className={s.columnCount}>{count}</span>
      </div>
      {children}
    </div>
  )
}

function Done({ children }: { children: string }) {
  return (
    <div className={cx(s.card, s.cardDone)}>
      <svg
        className={s.check}
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#17734F"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12l5 5 9-10" />
      </svg>
      <span className={s.doneText}>{children}</span>
    </div>
  )
}

/**
 * Task Manager: a three-column sprint board.
 * A drawn mock-up, hidden from assistive tech.
 */
export function TaskBoardPreview() {
  return (
    <div aria-hidden="true" className={cx('rl-lift', s.window)}>
      <div className={s.header}>
        <div className={s.heading}>
          <span className={s.title}>Sprint board</span>
          <span className={s.summary}>9 tasks · 2 done</span>
        </div>
        <div className={s.actions}>
          <div className={s.avatars}>
            <span className={cx(s.avatar, s.avatarOwner)}>CS</span>
            <span className={cx(s.avatar, s.avatarStacked, s.avatarMate)}>AL</span>
            <span className={cx(s.avatar, s.avatarStacked, s.avatarMore)}>+2</span>
          </div>
          <span className={s.newTask}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            New task
          </span>
        </div>
      </div>

      <div className={s.board}>
        <Column name="To do" count={3}>
          <div className={s.card}>
            <span className={s.cardText}>Empty state for a brand-new board</span>
            <Tag area="ux" />
          </div>
          <div className={s.card}>
            <span className={s.cardText}>Validate the new-task form</span>
            <Tag area="frontend" />
          </div>
          <div className={s.card}>
            <span className={s.cardText}>Rate-limit write endpoints</span>
            <Tag area="api" />
          </div>
        </Column>

        <Column name="In progress" count={2}>
          <div className={cx(s.card, s.cardActive)}>
            <span className={s.cardText}>Optimistic update when editing a task</span>
            <div className={s.cardFooter}>
              <Tag area="frontend" alone={false} />
              <span className={s.assignee}>CS</span>
            </div>
          </div>
          <div className={s.card}>
            <span className={s.cardCode}>PATCH /tasks/:id</span>
            <Tag area="api" />
          </div>
        </Column>

        <Column name="Done" count={2}>
          <Done>MongoDB task schema</Done>
          <Done>Create-task modal</Done>
        </Column>
      </div>
    </div>
  )
}
