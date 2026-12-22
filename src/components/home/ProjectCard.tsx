import type { ReactNode } from 'react'
import type { Project } from '../../content/site.ts'
import { cx } from '../../lib/cx.ts'
import { ArrowUpRightIcon } from '../ui/icons.tsx'
import { TextLink } from '../ui/TextLink.tsx'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  /** Sets the stage background. It is the project's own colour, so it comes from its preview. */
  stageClassName: string
  /** The label pinned to the stage corner. */
  chip: ReactNode
  /** The mock-up. It must be aria-hidden; the card supplies the spoken caption. */
  children: ReactNode
}

/**
 * A project in the work grid: a 400px stage holding the mock-up, then the
 * index, title, description, stack and link.
 *
 * The stage clips its contents. Previews are larger than the stage and run
 * off its edges on purpose.
 */
export function ProjectCard({ project, stageClassName, chip, children }: ProjectCardProps) {
  return (
    <article className={cx('rl-card', styles.card)}>
      <figure className={cx(styles.stage, stageClassName)}>
        <figcaption className="sr-only">{project.caption}</figcaption>
        {chip}
        {children}
      </figure>

      <div className={styles.body}>
        <div className={styles.eyebrow}>
          <span className={styles.index}>{project.index}</span>
          <span className={styles.kind}>{project.kind}</span>
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.footer}>
          <span className={styles.stack}>{project.stack}</span>
          <TextLink
            href={project.link.href}
            aria-label={project.link.name}
            external={project.link.external ?? true}
          >
            {project.link.label}
            <ArrowUpRightIcon size={14} />
          </TextLink>
        </div>
      </div>
    </article>
  )
}
