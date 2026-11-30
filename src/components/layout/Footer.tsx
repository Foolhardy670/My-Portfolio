import { Link } from 'react-router-dom'
import { footer } from '../../content/site.ts'
import { ArrowUpIcon } from '../ui/icons.tsx'
import { Container } from './Container.tsx'
import styles from './Footer.module.css'

/**
 * The homepage footer: copyright, the credit that links to the design
 * system page, the typefaces, and a way back to the top.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <span>{footer.copyright}</span>
        <Link to={footer.system.to} className={styles.system}>
          {footer.system.label}
        </Link>
        <span>{footer.type}</span>
        <a href={footer.top.href} className={styles.top}>
          {footer.top.label}
          <ArrowUpIcon size={13} />
        </a>
      </Container>
    </footer>
  )
}
