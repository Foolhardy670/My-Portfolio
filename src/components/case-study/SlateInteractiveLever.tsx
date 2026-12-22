import { useMemo, useState } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './SlateInteractiveLever.module.css'

interface Preset {
  label: string
  balance: number
  apr: number
  currentPayment: number
  tryPayment: number
}

const PRESETS: readonly Preset[] = [
  { label: 'Everyday card', balance: 4812, apr: 24.99, currentPayment: 150, tryPayment: 300 },
  { label: 'Two cards', balance: 8400, apr: 27.49, currentPayment: 260, tryPayment: 480 },
  { label: 'Starter balance', balance: 1950, apr: 21.99, currentPayment: 70, tryPayment: 165 },
]

interface AmortizationResult {
  covered: boolean
  months: number
  totalInterest: number
  debtFreeLabel: string
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function simulatePayoff(balance: number, apr: number, monthlyPayment: number): AmortizationResult {
  const monthlyRate = apr / 100 / 12
  const firstMonthInterest = balance * monthlyRate
  if (monthlyPayment <= firstMonthInterest + 0.5) {
    return { covered: false, months: Infinity, totalInterest: Infinity, debtFreeLabel: 'Never' }
  }

  let remaining = balance
  let months = 0
  let totalInterest = 0
  const maxMonths = 360

  while (remaining > 0.01 && months < maxMonths) {
    const interest = remaining * monthlyRate
    totalInterest += interest
    remaining = remaining + interest - monthlyPayment
    months += 1
  }

  // Anchored to December 2026 for deterministic SSR/client output.
  const baseYear = 2026
  const baseMonthIndex = 11
  const totalMonthIndex = baseMonthIndex + months
  const year = baseYear + Math.floor(totalMonthIndex / 12)
  const month = MONTHS[totalMonthIndex % 12]

  return {
    covered: months < maxMonths,
    months,
    totalInterest,
    debtFreeLabel: months < maxMonths ? `${month} ${year}` : '30+ yrs',
  }
}

const currency = (n: number) =>
  `$${Math.round(n).toLocaleString('en-US')}`

const dailyCurrency = (n: number) =>
  `$${n.toFixed(2)}`

function formatDuration(months: number): string {
  const yrs = Math.floor(months / 12)
  const rem = months % 12
  if (yrs === 0) return `${rem} mo`
  if (rem === 0) return `${yrs} yr${yrs === 1 ? '' : 's'}`
  return `${yrs} yr${yrs === 1 ? '' : 's'} ${rem} mo`
}

/**
 * Interactive coded prototype of SLATE's core payoff lever.
 * Lets hiring managers test real amortization math, state changes, and edge cases
 * directly inside the case study.
 */
export function SlateInteractiveLever() {
  const [presetIndex, setPresetIndex] = useState(0)
  const [balance, setBalance] = useState(PRESETS[0].balance)
  const [apr, setApr] = useState(PRESETS[0].apr)
  const [payment, setPayment] = useState(PRESETS[0].tryPayment)

  const baselinePayment = useMemo(() => {
    // Realistic minimum/baseline pace: ~3% of balance (at least $45).
    return Math.max(45, Math.round((balance * 0.031) / 5) * 5)
  }, [balance])

  const minSlider = Math.max(40, Math.round((balance * (apr / 100 / 12) * 0.8) / 5) * 5)
  const maxSlider = Math.max(600, Math.round((balance * 0.22) / 10) * 10)

  const dailyInterest = (balance * (apr / 100)) / 365
  const baseline = useMemo(
    () => simulatePayoff(balance, apr, Math.max(baselinePayment, balance * (apr / 100 / 12) + 15)),
    [balance, apr, baselinePayment],
  )
  const current = useMemo(() => simulatePayoff(balance, apr, payment), [balance, apr, payment])

  const interestSaved =
    current.covered && baseline.covered ? Math.max(0, baseline.totalInterest - current.totalInterest) : 0
  const monthsSaved =
    current.covered && baseline.covered ? Math.max(0, baseline.months - current.months) : 0

  function applyPreset(index: number) {
    const p = PRESETS[index]
    setPresetIndex(index)
    setBalance(p.balance)
    setApr(p.apr)
    setPayment(p.tryPayment)
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div>
          <span className={styles.kicker}>Interactive prototype · Deterministic math</span>
          <h3 className={styles.title}>Try the payoff lever yourself</h3>
          <p className={styles.sub}>
            Drag the payment slider—or push it below the monthly interest floor to see how SLATE
            handles the edge case without shame or fake zeros.
          </p>
        </div>

        <div className={styles.presets} role="group" aria-label="Example card balances">
          {PRESETS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(idx)}
              className={cx(styles.presetBtn, presetIndex === idx && styles.presetActive)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <label className={styles.control}>
            <span className={styles.controlRow}>
              <span className={styles.controlLabel}>Card balance</span>
              <span className={styles.controlValue}>{currency(balance)}</span>
            </span>
            <input
              type="range"
              min={500}
              max={15000}
              step={100}
              value={balance}
              onChange={(e) => {
                setPresetIndex(-1)
                setBalance(Number(e.target.value))
              }}
              className={styles.range}
            />
          </label>

          <label className={styles.control}>
            <span className={styles.controlRow}>
              <span className={styles.controlLabel}>Card APR</span>
              <span className={styles.controlValue}>{apr.toFixed(2)}%</span>
            </span>
            <input
              type="range"
              min={12}
              max={31}
              step={0.25}
              value={apr}
              onChange={(e) => {
                setPresetIndex(-1)
                setApr(Number(e.target.value))
              }}
              className={styles.range}
            />
          </label>

          <label className={styles.control}>
            <span className={styles.controlRow}>
              <span className={styles.controlLabel}>Try paying monthly</span>
              <span className={cx(styles.controlValue, styles.controlHighlight)}>
                {currency(payment)} / mo
              </span>
            </span>
            <input
              type="range"
              min={minSlider}
              max={maxSlider}
              step={10}
              value={Math.min(Math.max(payment, minSlider), maxSlider)}
              onChange={(e) => setPayment(Number(e.target.value))}
              className={styles.range}
            />
            <span className={styles.rangeHints}>
              <span>{currency(minSlider)}</span>
              <span>Monthly interest: {currency(balance * (apr / 100 / 12))}</span>
              <span>{currency(maxSlider)}</span>
            </span>
          </label>
        </div>

        <div className={styles.preview} aria-live="polite">
          <div className={styles.vellumCard}>
            <div className={styles.vellumTop}>
              <span className={styles.vellumEyebrow}>Debt-free by</span>
              <span className={styles.vellumPill}>{apr.toFixed(2)}% APR</span>
            </div>

            <div className={styles.vellumHero}>
              {current.covered ? current.debtFreeLabel : '—'}
            </div>

            {current.covered ? (
              <p className={styles.vellumCaption}>
                At {currency(payment)}/mo, finished in {formatDuration(current.months)}. From what
                you entered · deterministic amortization.
              </p>
            ) : (
              <p className={cx(styles.vellumCaption, styles.vellumWarning)}>
                {currency(payment)}/mo does not cover the {currency(balance * (apr / 100 / 12))}/mo
                interest charge. SLATE shows “—” instead of a misleading date.
              </p>
            )}

            <div className={styles.metrics}>
              <div className={styles.metricTile}>
                <span className={styles.metricLabel}>Bank takes / day</span>
                <span className={cx(styles.metricValue, styles.iris)}>
                  {dailyCurrency(dailyInterest)}
                </span>
              </div>

              <div className={styles.metricTile}>
                <span className={styles.metricLabel}>Total interest</span>
                <span className={cx(styles.metricValue, styles.iris)}>
                  {current.covered ? currency(current.totalInterest) : '—'}
                </span>
              </div>

              <div className={styles.metricTile}>
                <span className={styles.metricLabel}>Interest avoided</span>
                <span className={cx(styles.metricValue, styles.mint)}>
                  {current.covered ? currency(interestSaved) : '—'}
                </span>
                <span className={styles.metricSub}>
                  vs {currency(Math.max(baselinePayment, Math.ceil(balance * (apr / 100 / 12) + 15)))}/mo pace
                </span>
              </div>

              <div className={styles.metricTile}>
                <span className={styles.metricLabel}>Time saved</span>
                <span className={cx(styles.metricValue, styles.mint)}>
                  {current.covered && monthsSaved > 0 ? formatDuration(monthsSaved) : '—'}
                </span>
                <span className={styles.metricSub}>same balance, faster lever</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
