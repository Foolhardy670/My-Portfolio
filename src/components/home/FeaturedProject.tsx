import { slate } from '../../content/site.ts'
import { cx } from '../../lib/cx.ts'
import { SlateCashback } from '../previews/SlateCashback.tsx'
import { SlateTrueCost } from '../previews/SlateTrueCost.tsx'
import { Button } from '../ui/Button.tsx'
import { ArrowUpRightIcon } from '../ui/icons.tsx'
import { StageChip } from '../ui/StageChip.tsx'
import { StatusPill } from '../ui/StatusPill.tsx'
import styles from './FeaturedProject.module.css'

/**
 * 01, SLATE: the featured project. A text column beside a dot-grid stage
 * holding two phone screens, the second set 48px lower than the first.
 * The two halves wrap, so the stage drops below the text on narrower screens.
 */
export function FeaturedProject() {
  return (
    <article className={cx('rl-card', styles.card)}>
      <div className={styles.info}>
        <div className={styles.eyebrow}>
          <span className={styles.index}>{slate.eyebrow}</span>
          <StatusPill>{slate.status}</StatusPill>
        </div>

        <div className={styles.summary}>
          <h3 className={styles.title}>{slate.title}</h3>
          <p className={styles.lede}>{slate.lede}</p>
          <p className={styles.description}>{slate.description}</p>
        </div>

        <dl className={styles.facts}>
          {slate.facts.map((fact) => (
            <div key={fact.term}>
              <dt className={styles.term}>{fact.term}</dt>
              <dd className={styles.detail}>{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.actions}>
          <Button variant="primary" gap={10} href={slate.action.href}>
            {slate.action.label}
            <ArrowUpRightIcon size={15} strokeWidth={2.2} />
          </Button>
          <Button variant="ghost" gap={10} href={slate.secondaryAction.href} external>
            {slate.secondaryAction.label}
            <ArrowUpRightIcon size={15} strokeWidth={2} />
          </Button>
        </div>
      </div>

      <figure className={styles.stage}>
        <figcaption className="sr-only">{slate.caption}</figcaption>
        <StageChip tone="ink" placement="featured">
          {slate.chip}
        </StageChip>
        <SlateTrueCost />
        <SlateCashback className={styles.lower} />
      </figure>
    </article>
  )
}
