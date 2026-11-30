import { cx } from '../../lib/cx.ts'
import s from './FitFuelPreview.module.css'

/** Stage background for the FitFuel card. */
export const fitFuelStage = s.stage

const MACROS = [
  { name: 'Protein', amount: '128 / 160 g', percent: 80 },
  { name: 'Carbs', amount: '190 / 260 g', percent: 73 },
  { name: 'Fat', amount: '52 / 80 g', percent: 65 },
]

const MEALS = [
  { name: 'Greek yogurt bowl', when: 'Breakfast · 7:40 AM', kcal: '420', swatch: s.swatchOat },
  { name: 'Chicken rice bowl', when: 'Lunch · 12:15 PM', kcal: '690', swatch: s.swatchLeaf },
  { name: 'Protein shake', when: 'Snack · 3:30 PM', kcal: '230', swatch: s.swatchLilac },
]

/**
 * FitFuel: a dashboard with a calorie ring, macro bars and today's meals.
 * A drawn mock-up, hidden from assistive tech.
 */
export function FitFuelPreview() {
  return (
    <div aria-hidden="true" className={cx('rl-lift', s.window)}>
      <div className={s.bar}>
        <div className={s.brand}>
          <span className={s.brandMark}>
            <span className={s.brandDot} />
          </span>
          FitFuel
        </div>
        <div className={s.tabs}>
          <span className={cx(s.tab, s.tabActive)}>Today</span>
          <span className={s.tab}>Meals</span>
          <span className={s.tab}>Progress</span>
        </div>
        <span className={s.avatar}>CS</span>
      </div>

      <div className={s.body}>
        <div className={s.ringCard}>
          <span className={s.day}>Thursday</span>
          <div className={s.ring}>
            {/* 242 of the 314px circumference: 1,840 of 2,400 kcal eaten. */}
            <svg className={s.ringSvg} width="128" height="128" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#2A2C26" strokeWidth="11" />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#CFF04A"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="242 314"
              />
            </svg>
            <div className={s.ringLabel}>
              <span className={s.ringValue}>560</span>
              <span className={s.ringUnit}>kcal left</span>
            </div>
          </div>
          <span className={s.eaten}>1,840 of 2,400 eaten</span>
        </div>

        <div className={s.detail}>
          <div className={s.detailHeader}>
            <span className={s.detailTitle}>Macros</span>
            <span className={s.detailNote}>On track</span>
          </div>

          {MACROS.map((macro) => (
            <div key={macro.name} className={s.macro}>
              <div className={s.macroHeader}>
                <span>{macro.name}</span>
                <span className={s.macroAmount}>{macro.amount}</span>
              </div>
              <div className={s.macroTrack}>
                <div className={s.macroFill} style={{ width: `${macro.percent}%` }} />
              </div>
            </div>
          ))}

          <div className={s.rule} />

          {MEALS.map((meal) => (
            <div key={meal.name} className={s.meal}>
              <span className={cx(s.swatch, meal.swatch)} />
              <div className={s.mealText}>
                <span className={s.mealName}>{meal.name}</span>
                <span className={s.mealWhen}>{meal.when}</span>
              </div>
              <span className={s.mealKcal}>{meal.kcal}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
