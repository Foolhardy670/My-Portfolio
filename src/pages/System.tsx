import { ColorSection } from '../components/system/ColorSection.tsx'
import { ComponentsSection } from '../components/system/ComponentsSection.tsx'
import { MotionSection } from '../components/system/MotionSection.tsx'
import { StructureSection } from '../components/system/StructureSection.tsx'
import { SystemFooter } from '../components/system/SystemFooter.tsx'
import { SystemHeader } from '../components/system/SystemHeader.tsx'
import { SystemPrinciples } from '../components/system/SystemPrinciples.tsx'
import { SystemTitle } from '../components/system/SystemTitle.tsx'
import { TypeSection } from '../components/system/TypeSection.tsx'
import { pages } from '../content/site.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import styles from './System.module.css'

/** The Redline design-system sheet. Sections are in reading order. */
export default function System() {
  usePageMeta(pages.system)

  return (
    <div className={styles.page}>
      <SystemHeader />
      <main id="main">
        <SystemTitle />
        <SystemPrinciples />
        <ColorSection />
        <TypeSection />
        <StructureSection />
        <ComponentsSection />
        <MotionSection />
      </main>
      <SystemFooter />
    </div>
  )
}
