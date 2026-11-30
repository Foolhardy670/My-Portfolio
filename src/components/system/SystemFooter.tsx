import { footer } from '../../content/system.ts'
import styles from './SystemFooter.module.css'

/** The mono strip that closes the sheet: version, credit, typefaces. */
export function SystemFooter() {
  return (
    <footer className={styles.strip}>
      <span>{footer.version}</span>
      <span>{footer.credit}</span>
      <span>{footer.type}</span>
    </footer>
  )
}
