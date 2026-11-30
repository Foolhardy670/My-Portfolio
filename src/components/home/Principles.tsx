import { principles } from '../../content/site.ts'
import { Container } from '../layout/Container.tsx'
import { Principle } from '../ui/Principle.tsx'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import { SectionHeading } from './SectionHeading.tsx'
import styles from './Principles.module.css'

/**
 * (02) Principles: four rules on a slightly lifted band. Each sits under a
 * hairline with a Redline registration mark at its start.
 */
export function Principles() {
  return (
    <section id="principles" className={styles.principles}>
      <Container>
        <SectionLabel {...principles.label} />
        <SectionHeading lines={principles.title} intro={principles.intro} introWidth={420} />
        <div className={styles.grid}>
          {principles.items.map((item) => (
            <Principle key={item.index} {...item} />
          ))}
        </div>
      </Container>
    </section>
  )
}
