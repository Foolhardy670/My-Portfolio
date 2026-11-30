import { Link } from 'react-router-dom'
import { nav, pages } from '../../content/site.ts'
import { header } from '../../content/system.ts'
import { Monogram } from '../ui/Monogram.tsx'
import styles from './SystemHeader.module.css'

/**
 * The mono strip across the top of the sheet: mark and page name, version,
 * date. The [KCS] mark is the way back to the homepage; in the design it is
 * plain text, and it looks the same as a link.
 */
export function SystemHeader() {
  return (
    <header className={styles.strip}>
      <span>
        <Link to={pages.home.path} aria-label={nav.homeLabel} className={styles.home}>
          <Monogram />
        </Link>
        {/* One string, so the slash and the words share a text node, as in the design. */}
        {` / ${header.page}`}
      </span>
      <span>{header.version}</span>
      <span>{header.date}</span>
    </header>
  )
}
