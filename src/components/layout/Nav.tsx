import { links, nav } from '../../content/site.ts'
import { Button } from '../ui/Button.tsx'
import { DownloadIcon } from '../ui/icons.tsx'
import { Monogram } from '../ui/Monogram.tsx'
import { StatusDot } from '../ui/StatusPill.tsx'
import { Container } from './Container.tsx'
import styles from './Nav.module.css'

/** The page header: the [KCS] mark, four numbered section links, status and résumé. */
export function Nav() {
  return (
    <header className={styles.header}>
      <Container as="nav" aria-label="Primary" className={styles.nav}>
        <a href="#top" aria-label={nav.homeLabel} className={styles.mark}>
          <Monogram />
        </a>

        <div className={styles.links}>
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              <span className={styles.index}>{link.index}</span>
              {link.label}
            </a>
          ))}
        </div>

        <div className={styles.aside}>
          <span className={styles.status}>
            <StatusDot size={7} />
            {nav.status}
          </span>
          <Button variant="ghost" size="sm" href={links.resume} external>
            {nav.resume}
            <DownloadIcon size={15} />
          </Button>
        </div>
      </Container>
    </header>
  )
}
