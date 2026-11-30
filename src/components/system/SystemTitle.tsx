import { title } from '../../content/system.ts'
import { Dimension } from '../annotations/Dimension.tsx'
import styles from './SystemTitle.module.css'

/**
 * The sheet's title: the h1 with a dimension line measured against it, and
 * the intro. The dimension line is on the annotation layer, like the marks
 * on the homepage hero: it hides at 760px and below and with SHOW_ANNOTATIONS.
 */
export function SystemTitle() {
  return (
    <div className={styles.title}>
      <h1 className={styles.name}>
        <span className={styles.word}>
          {title.name}
          <span className={styles.period}>.</span>
          <Dimension orientation="horizontal" label={title.tag} className={styles.measure} />
        </span>
      </h1>
      <p className={styles.intro}>
        <span className={styles.lead}>{title.lead}</span>
        {/* One string, so the space and the sentence share a text node. */}
        {` ${title.rest}`}
      </p>
    </div>
  )
}
