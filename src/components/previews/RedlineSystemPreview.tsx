import { cx } from '../../lib/cx.ts'
import s from './RedlineSystemPreview.module.css'

/** Stage background for the Redline System card. */
export const redlineStage = s.stage

const SWATCHES = [
  { name: 'Ink 950', hex: '#0B0C0E', ratio: '16.4:1', bg: '#0B0C0E', fg: '#EDEBE5', border: true },
  { name: 'Bone', hex: '#EDEBE5', ratio: 'AAA', bg: '#EDEBE5', fg: '#0B0C0E', border: false },
  { name: 'Redline', hex: '#FF5533', ratio: '6.2:1', bg: '#FF5533', fg: '#0B0C0E', border: false },
  { name: 'Mint', hex: '#5EE6B0', ratio: '12.4:1', bg: '#5EE6B0', fg: '#0B0C0E', border: false },
] as const

const SPACING = [
  { token: 's-2', width: 16 },
  { token: 's-4', width: 32 },
  { token: 's-6', width: 56 },
  { token: 's-8', width: 88 },
] as const

/**
 * Redline Design System preview: a live token, contrast and control spec
 * specimen rendered inside the Work grid stage. Hidden from assistive tech;
 * ProjectCard supplies the spoken caption.
 */
export function RedlineSystemPreview() {
  return (
    <div aria-hidden="true" className={cx('rl-lift', s.sheet)}>
      <div className={s.topBar}>
        <span className={s.mark}>[ KCS ] / REDLINE</span>
        <span className={s.version}>TOKENS · WCAG AAA</span>
      </div>

      <div className={s.swatches}>
        {SWATCHES.map((swatch) => (
          <div
            key={swatch.name}
            className={cx(s.swatch, swatch.border && s.swatchBorder)}
            style={{ backgroundColor: swatch.bg, color: swatch.fg }}
          >
            <span className={s.swatchRatio}>{swatch.ratio}</span>
            <span className={s.swatchName}>{swatch.name}</span>
          </div>
        ))}
      </div>

      <div className={s.lower}>
        <div className={s.typeCard}>
          <span className={s.cardLabel}>TYPE SCALE</span>
          <span className={s.typeSample}>
            Aa<span className={s.dot}>.</span>
          </span>
          <span className={s.typeMeta}>Archivo wdth 125 · JetBrains Mono</span>
        </div>

        <div className={s.specCard}>
          <span className={s.cardLabel}>4PT RHYTHM &amp; FOCUS</span>
          <div className={s.bars}>
            {SPACING.map((step) => (
              <div key={step.token} className={s.barRow}>
                <span className={s.barToken}>{step.token}</span>
                <span className={s.barFill} style={{ width: `${step.width}px` }} />
              </div>
            ))}
          </div>
          <div className={s.controlRow}>
            <span className={s.pillPrimary}>Primary · 48px</span>
            <span className={s.specBadge}>HIT 44+</span>
          </div>
        </div>
      </div>
    </div>
  )
}
