import { hero } from '../../content/site.ts'
import { ColumnGuides } from '../annotations/ColumnGuides.tsx'
import { CursorFlag } from '../annotations/CursorFlag.tsx'
import { Dimension } from '../annotations/Dimension.tsx'
import { Container } from '../layout/Container.tsx'
import { Button } from '../ui/Button.tsx'
import { ArrowDownIcon } from '../ui/icons.tsx'
import styles from './Hero.module.css'

/**
 * The hero: column guides, a mono meta row, the two-line name with its
 * redline annotations, the statement with intro and actions, and four facts.
 *
 * The annotations hang off the word boxes, not the page. Each word is a
 * positioned inline-block and the marks are placed against it in em, so
 * they follow the name as its clamp() scales.
 */
export function Hero() {
  const { meta, name, annotations, statement, actions } = hero

  return (
    <section id="top" className={styles.hero}>
      <Container className={styles.inner}>
        <ColumnGuides />

        <div className={styles.meta}>
          <span>
            <span className={styles.metaIndex}>{meta.index}</span>
            {/* One string, so the space and the words share a text node. Split, the
                first glyph after the space is antialiased differently from the design. */}
            {` ${meta.edition}`}
          </span>
          <span>{meta.role}</span>
          <span>{meta.location}</span>
        </div>

        <h1 className={styles.name}>
          <span className={styles.line}>
            <span className={styles.word}>
              {name.first}
              <Dimension
                orientation="vertical"
                label={annotations.capHeight}
                className={styles.capHeight}
              />
            </span>
          </span>
          {/* A real space between the lines. It is invisible between two blocks, and it
              keeps the heading from being read out as one word. */}{' '}
          <span className={styles.line}>
            <span className={styles.word}>
              {name.last}
              <span className={styles.period}>.</span>
              <Dimension
                orientation="horizontal"
                label={annotations.typeSpec}
                className={styles.nameWidth}
              />
              <CursorFlag name={annotations.cursor} className={styles.cursor} />
            </span>
          </span>
        </h1>

        <div className={styles.pitch}>
          <Dimension
            orientation="vertical"
            label={annotations.rhythm}
            labelPlacement="start"
            className={styles.rhythm}
          />
          <p className={styles.statement}>
            {statement.lead}
            <span className={styles.statementRest}>{statement.rest}</span>
          </p>
          <div className={styles.introColumn}>
            <p className={styles.intro}>{hero.intro}</p>
            <div className={styles.actions}>
              <Button variant="primary" size="lg" gap={10} href={actions.work.href}>
                {actions.work.label}
                <ArrowDownIcon size={16} strokeWidth={2.2} />
              </Button>
              <Button variant="ghost" size="lg" gap={10} href={actions.contact.href}>
                {actions.contact.label}
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.facts}>
          {hero.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <span className={styles.factLabel}>{fact.label}</span>
              <span className={styles.factValue}>{fact.value}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
