import { slate } from '../../content/site.ts'
import { cx } from '../../lib/cx.ts'
import { Dimension } from '../annotations/Dimension.tsx'
import { FrameLabel } from '../annotations/FrameLabel.tsx'
import { HitBox } from '../annotations/HitBox.tsx'
import { PhoneFrame } from './PhoneFrame.tsx'
import s from './slate.module.css'

/**
 * SLATE, True cost: what a balance really costs at the current payment.
 * A drawn mock-up, hidden from assistive tech. It carries three redline
 * annotations: the screen padding, the balance type spec and the button's
 * hit box.
 */
export function SlateTrueCost({ className }: { className?: string }) {
  const frame = slate.frames.trueCost

  return (
    <div aria-hidden="true" className={cx(s.column, className)}>
      <FrameLabel title={frame.title} dimensions={frame.dimensions} />
      <PhoneFrame screenClassName={cx(s.screen, s.trueCostScreen)}>
        <Dimension
          orientation="horizontal"
          label="20"
          labelPlacement="above"
          tagSize="mini"
          tagTight
          className={s.paddingMark}
        />

        <div className={s.cardHeader}>
          <div className={s.cardName}>
            <span className={s.cardTitle}>Everyday card</span>
            <span className={s.cardNumber}>•• 2031</span>
          </div>
          <span className={s.apr}>24.99% APR</span>
        </div>

        <div className={s.balance}>
          <span className={s.label}>Balance</span>
          <span className={s.balanceValue}>$4,812.40</span>
          <HitBox
            label="34 / 700 / −3%"
            className={s.balanceMark}
            tagClassName={s.balanceMarkTag}
          />
        </div>

        <div className={s.costCard}>
          <span className={s.labelOnDark}>The true cost</span>
          <span className={s.costLead}>Paying $150 a month, the bank keeps</span>
          <span className={s.costValue}>$3,213</span>
          <span className={s.costNote}>in interest over 4 yrs 6 mo</span>
        </div>

        <div className={s.slider}>
          <div className={s.sliderHeader}>
            <span className={s.sliderLabel}>Try paying</span>
            <span className={s.sliderValue}>$300 / mo</span>
          </div>
          <div className={s.track}>
            <div className={s.trackFill} />
            <div className={s.knob} />
          </div>
        </div>

        <div className={s.tiles}>
          <div className={s.tile}>
            <span className={s.tileLabel}>You keep</span>
            <span className={cx(s.tileValue, s.tileValueGood)}>$2,109</span>
          </div>
          <div className={s.tile}>
            <span className={s.tileLabel}>Debt-free</span>
            <span className={s.tileValue}>Jul 2028</span>
          </div>
        </div>

        <div className={s.cta}>
          <span className={s.ctaButton}>Build my payoff plan</span>
          <HitBox label="Hit 48 · AAA 15.9:1" className={s.ctaMark} tagClassName={s.ctaMarkTag} />
        </div>
      </PhoneFrame>
    </div>
  )
}
