import { links } from '../../content/site.ts'
import {
  annotationKit as kit,
  componentsSection,
  controlCaptions as captions,
  controlLabels as labels,
} from '../../content/system.ts'
import { cx } from '../../lib/cx.ts'
import { Crosshair } from '../annotations/Crosshair.tsx'
import { CursorFlag } from '../annotations/CursorFlag.tsx'
import { Dimension } from '../annotations/Dimension.tsx'
import { FrameLabel } from '../annotations/FrameLabel.tsx'
import { HitBox } from '../annotations/HitBox.tsx'
import { SpecTag } from '../annotations/SpecTag.tsx'
import { Button } from '../ui/Button.tsx'
import { Chip } from '../ui/Chip.tsx'
import { ArrowDownIcon, ArrowUpRightIcon } from '../ui/icons.tsx'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import { StageChip } from '../ui/StageChip.tsx'
import { StatusPill } from '../ui/StatusPill.tsx'
import { TextLink } from '../ui/TextLink.tsx'
import { SystemSection } from './SystemSection.tsx'
import styles from './ComponentsSection.module.css'

/** (D) Components: the controls, the labels and the annotation kit, each as a live specimen. */
export function ComponentsSection() {
  const primaryLabel = (
    <>
      {labels.primary}
      <ArrowDownIcon size={14} strokeWidth={2.2} />
    </>
  )

  return (
    <SystemSection copy={componentsSection}>
      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.primaryRest}</span>
          <Button variant="primary">{primaryLabel}</Button>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.primaryHover}</span>
          <Button variant="primary" state="hover">
            {primaryLabel}
          </Button>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.primaryFocus}</span>
          <Button variant="primary" state="focus">
            {primaryLabel}
          </Button>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.ghostRest}</span>
          <Button variant="ghost">{labels.ghost}</Button>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.ghostHover}</span>
          <Button variant="ghost" state="hover">
            {labels.ghost}
          </Button>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.textLink}</span>
          <TextLink href={links.github} external underline>
            {labels.textLink}
            <ArrowUpRightIcon size={14} />
          </TextLink>
        </div>
      </div>

      {/* Labels */}
      <div className={styles.labels}>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.sectionLabel}</span>
          <SectionLabel className={styles.stretch} {...labels.sectionLabel} />
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.status}</span>
          <div className={styles.statusRow}>
            <StatusPill pulse={false}>{labels.live}</StatusPill>
            <StageChip tone="ink" placement="inline">
              {labels.shipped}
            </StageChip>
          </div>
        </div>
        <div className={styles.specimen}>
          <span className={styles.caption}>{captions.toolChip}</span>
          <div className={styles.chipRow}>
            {labels.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Annotation kit */}
      <div className={styles.kit}>
        <div className={styles.kitItem}>
          <div aria-hidden="true" className={cx(styles.stage, styles.dotted)}>
            <Dimension
              specimen
              orientation="vertical"
              label={kit.vertical.tag}
              labelPlacement="start"
              className={styles.verticalDemo}
            />
          </div>
          <span className={styles.kitName}>{kit.vertical.name}</span>
          <span className={styles.kitNote}>{kit.vertical.note}</span>
        </div>

        <div className={styles.kitItem}>
          <div aria-hidden="true" className={cx(styles.stage, styles.dotted)}>
            <Dimension
              specimen
              orientation="horizontal"
              label={kit.horizontal.tag}
              className={styles.horizontalDemo}
            />
          </div>
          <span className={styles.kitName}>{kit.horizontal.name}</span>
          <span className={styles.kitNote}>{kit.horizontal.note}</span>
        </div>

        <div className={styles.kitItem}>
          <div aria-hidden="true" className={cx(styles.stage, styles.dotted)}>
            <span className={styles.hitTarget}>
              {kit.hitBox.target}
              <HitBox specimen className={styles.hitOutline} />
              <SpecTag size="mini" className={styles.hitTag}>
                {kit.hitBox.tag}
              </SpecTag>
            </span>
          </div>
          <span className={styles.kitName}>{kit.hitBox.name}</span>
          <span className={styles.kitNote}>{kit.hitBox.note}</span>
        </div>

        <div className={styles.kitItem}>
          <div aria-hidden="true" className={styles.stage}>
            <span className={styles.crossFrame}>
              <Crosshair corner="tl" />
              <Crosshair corner="tr" />
              <Crosshair corner="bl" />
              <Crosshair corner="br" />
            </span>
          </div>
          <span className={styles.kitName}>{kit.crosshair.name}</span>
          <span className={styles.kitNote}>{kit.crosshair.note}</span>
        </div>

        <div className={styles.kitItem}>
          <div aria-hidden="true" className={cx(styles.stage, styles.dotted)}>
            <CursorFlag specimen name={kit.cursorFlag.flag} />
          </div>
          <span className={styles.kitName}>{kit.cursorFlag.name}</span>
          <span className={styles.kitNote}>{kit.cursorFlag.note}</span>
        </div>

        <div className={styles.kitItem}>
          <div aria-hidden="true" className={styles.frameStage}>
            <FrameLabel
              size="sm"
              title={kit.frameLabel.title}
              dimensions={kit.frameLabel.dimensions}
            />
            <span className={styles.artboard} />
          </div>
          <span className={styles.kitName}>{kit.frameLabel.name}</span>
          <span className={styles.kitNote}>{kit.frameLabel.note}</span>
        </div>
      </div>
    </SystemSection>
  )
}
