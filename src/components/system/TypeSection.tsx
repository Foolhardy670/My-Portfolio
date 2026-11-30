import type { ReactNode } from 'react'
import { typeScale as scale, typeSection } from '../../content/system.ts'
import { SpecTag } from '../annotations/SpecTag.tsx'
import { SystemSection } from './SystemSection.tsx'
import styles from './TypeSection.module.css'

interface RowProps {
  entry: { name: string; spec: readonly [string, string] }
  /** The specimen: one element, set in the style the row describes. */
  children: ReactNode
}

/** One row of the scale: the style's name and spec on the left, its specimen on the right. */
function Row({ entry, children }: RowProps) {
  return (
    <div className={styles.row}>
      <div className={styles.meta}>
        <span className={styles.name}>{entry.name}</span>
        <span className={styles.spec}>
          {entry.spec[0]}
          <br />
          {entry.spec[1]}
        </span>
      </div>
      {children}
    </div>
  )
}

/** (B) Type: the nine styles of the scale, each set at full size. */
export function TypeSection() {
  return (
    <SystemSection copy={typeSection}>
      <div className={styles.scale}>
        <Row entry={scale.displayXl}>
          <span className={styles.displayXl}>
            {scale.displayXl.sample}
            <span className={styles.accent}>.</span>
          </span>
        </Row>

        <Row entry={scale.displayL}>
          <span className={styles.displayL}>{scale.displayL.sample}</span>
        </Row>

        <Row entry={scale.heading1}>
          <span className={styles.heading1}>{scale.heading1.sample}</span>
        </Row>

        <Row entry={scale.statement}>
          <span className={styles.statement}>
            {/* One string, so the words and the trailing space share a text node. */}
            {`${scale.statement.sample.lead} `}
            <span className={styles.muted}>{scale.statement.sample.rest}</span>
          </span>
        </Row>

        <Row entry={scale.heading3}>
          <span className={styles.heading3}>{scale.heading3.sample}</span>
        </Row>

        <Row entry={scale.bodyL}>
          <span className={styles.bodyL}>{scale.bodyL.sample}</span>
        </Row>

        <Row entry={scale.body}>
          <span className={styles.body}>{scale.body.sample}</span>
        </Row>

        <Row entry={scale.label}>
          <span className={styles.label}>
            <span className={styles.accent}>{scale.label.sample.index}</span>
            {` ${scale.label.sample.text}`}
          </span>
        </Row>

        <Row entry={scale.specTag}>
          <SpecTag className={styles.tag}>{scale.specTag.sample}</SpecTag>
        </Row>
      </div>
    </SystemSection>
  )
}
