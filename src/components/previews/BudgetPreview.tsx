import { cx } from '../../lib/cx.ts'
import s from './BudgetPreview.module.css'

/** Stage background for the Budget Tracker card. */
export const budgetStage = s.stage
/** The stage chip takes Budget Tracker's own colours rather than a Redline tone. */
export const budgetChip = s.chip

/** Bar heights in px, out of a 104px plot. */
const MONTHS = [
  { month: 'Jun', income: 84, spending: 70 },
  { month: 'Jul', income: 80, spending: 66 },
  { month: 'Aug', income: 90, spending: 82 },
  { month: 'Sep', income: 86, spending: 62 },
  { month: 'Oct', income: 94, spending: 76 },
  { month: 'Nov', income: 100, spending: 73 },
]
const CURRENT_MONTH = 'Nov'

const CATEGORIES = [
  { name: 'Rent', amount: '$1,150', percent: 92, fill: s.fillRent },
  { name: 'Groceries', amount: '$412', percent: 62, fill: s.fillGroceries },
  { name: 'Dining out', amount: '$240', percent: 48, fill: s.fillDining },
  { name: 'Transport', amount: '$186', percent: 37, fill: s.fillTransport },
]

/**
 * Budget Tracker: monthly totals, a six-month income and spending chart,
 * and spending by category. A drawn mock-up, hidden from assistive tech.
 * The chart is plain elements with fixed heights, not a chart library.
 */
export function BudgetPreview() {
  return (
    <div aria-hidden="true" className={cx('rl-lift', s.window)}>
      <div className={s.header}>
        <div className={s.headerText}>
          <span className={s.eyebrow}>Overview</span>
          <span className={s.title}>November 2026</span>
        </div>
        <span className={s.add}>+ Add transaction</span>
      </div>

      <div className={s.totals}>
        <div className={s.total}>
          <span className={s.totalLabel}>Income</span>
          <span className={s.totalValue}>$4,620</span>
        </div>
        <div className={s.total}>
          <span className={s.totalLabel}>Spent</span>
          <span className={s.totalValue}>$3,380</span>
        </div>
        <div className={cx(s.total, s.totalNet)}>
          <span className={s.totalLabel}>Net</span>
          <span className={cx(s.totalValue, s.totalValueNet)}>+$1,240</span>
        </div>
      </div>

      <div className={s.panels}>
        <div className={s.chart}>
          <div className={s.chartHeader}>
            <span className={s.panelTitle}>Income vs. spending</span>
            <span className={s.legend}>
              <span className={s.legendItem}>
                <span className={cx(s.legendKey, s.keyIncome)} />
                In
              </span>
              <span className={s.legendItem}>
                <span className={cx(s.legendKey, s.keySpending)} />
                Out
              </span>
            </span>
          </div>
          <div className={s.plot}>
            {MONTHS.map(({ month, income, spending }) => (
              <div key={month} className={s.month}>
                <div className={s.bars}>
                  <span className={cx(s.barShape, s.barIncome)} style={{ height: income }} />
                  <span className={cx(s.barShape, s.barSpending)} style={{ height: spending }} />
                </div>
                <span className={cx(s.monthLabel, month === CURRENT_MONTH && s.monthLabelCurrent)}>
                  {month}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={s.categories}>
          <span className={s.panelTitle}>By category</span>
          {CATEGORIES.map((category) => (
            <div key={category.name} className={s.category}>
              <div className={s.categoryHeader}>
                <span>{category.name}</span>
                <span className={s.categoryAmount}>{category.amount}</span>
              </div>
              <div className={s.categoryTrack}>
                <div
                  className={cx(s.categoryFill, category.fill)}
                  style={{ width: `${category.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
