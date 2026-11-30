import { colorSection, colorTokens, lineToken, swatchSample } from '../../content/system.ts'
import { cx } from '../../lib/cx.ts'
import { SystemSection } from './SystemSection.tsx'
import styles from './ColorSection.module.css'

interface TokenCardBodyProps {
  name: string
  value: string
  use: string
  token: string
}

/** The text under a swatch: name and value, what it is for, its token name. */
function TokenCardBody({ name, value, use, token }: TokenCardBodyProps) {
  return (
    <div className={styles.body}>
      <div className={styles.head}>
        <span className={styles.name}>{name}</span>
        <span className={styles.value}>{value}</span>
      </div>
      <span className={styles.use}>{use}</span>
      <span className={styles.token}>{token}</span>
    </div>
  )
}

/**
 * (A) Color: eight swatches and the three line strengths.
 *
 * Each swatch is painted from tokens.css through a class named after the
 * token's id, so the sheet shows the colours the site is actually using.
 */
export function ColorSection() {
  return (
    <SystemSection copy={colorSection}>
      <div className={styles.grid}>
        {colorTokens.map((color) => (
          <div key={color.id} className={styles.card}>
            <div className={cx(styles.swatch, styles[color.id])}>
              <span className={styles.sample}>{swatchSample}</span>
              <span className={styles.note}>{color.note}</span>
            </div>
            <TokenCardBody name={color.name} value={color.value} use={color.use} token={color.token} />
          </div>
        ))}

        <div className={styles.card}>
          <div className={styles.lines}>
            {lineToken.steps.map((step) => (
              <div key={step.id} className={styles.line}>
                <span className={cx(styles.rule, styles[step.id])} />
                <span className={styles.percent}>{step.label}</span>
              </div>
            ))}
          </div>
          <TokenCardBody
            name={lineToken.name}
            value={lineToken.value}
            use={lineToken.use}
            token={lineToken.token}
          />
        </div>
      </div>
    </SystemSection>
  )
}
