import { layoutGrid, radius, spacing, structureSection } from '../../content/system.ts'
import { cx } from '../../lib/cx.ts'
import { Dimension } from '../annotations/Dimension.tsx'
import { SystemSection } from './SystemSection.tsx'
import styles from './StructureSection.module.css'

const GRID_COLUMNS = 12

/** (C) Structure: the spacing scale, the radii and the one shadow, and the layout grid. */
export function StructureSection() {
  return (
    <SystemSection copy={structureSection}>
      <div className={styles.grid}>
        {/* Spacing */}
        <div className={styles.spacing}>
          <span className={styles.spacingTitle}>{spacing.title}</span>
          {spacing.steps.map((step) => {
            // The bar's width is the datum itself, so it is set inline from the step.
            const bar = <span className={styles.bar} style={{ width: step.px }} />
            return (
              <div key={step.token} className={styles.step}>
                <span className={styles.stepToken}>{step.token}</span>
                <span>{step.px}</span>
                {step.use ? (
                  <span className={styles.barWithUse}>
                    {bar}
                    <span className={styles.stepUse}>{step.use}</span>
                  </span>
                ) : (
                  bar
                )}
              </div>
            )
          })}
        </div>

        {/* Radius and elevation */}
        <div className={styles.card}>
          <span className={styles.cardTitle}>{radius.title}</span>
          <div className={styles.radii}>
            {radius.steps.map((step) => (
              <div key={step.id} className={styles.radius}>
                <span className={cx(styles.shape, styles[step.id])} />
                <span className={styles.radiusLabel}>
                  {step.name}
                  <br />
                  <span className={styles.radiusUse}>{step.use}</span>
                </span>
              </div>
            ))}
          </div>
          <p className={styles.footnote}>{radius.note}</p>
        </div>

        {/* Layout grid */}
        <div className={styles.card}>
          <span className={styles.cardTitle}>{layoutGrid.title}</span>
          <div aria-hidden="true" className={styles.diagram}>
            {Array.from({ length: GRID_COLUMNS }, (_, i) => (
              <span key={i} className={styles.column} />
            ))}
            <Dimension specimen orientation="horizontal" className={styles.margin} />
          </div>
          <div className={styles.facts}>
            {layoutGrid.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span>{fact.value}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>{layoutGrid.note}</p>
        </div>
      </div>
    </SystemSection>
  )
}
