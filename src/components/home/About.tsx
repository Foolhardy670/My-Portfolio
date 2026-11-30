import { Fragment } from 'react'
import { about } from '../../content/site.ts'
import { Crosshair } from '../annotations/Crosshair.tsx'
import { Container } from '../layout/Container.tsx'
import { Chip } from '../ui/Chip.tsx'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import styles from './About.module.css'

/**
 * (03) About: a portrait frame beside the bio, the design and build
 * toolkits, and education.
 */
export function About() {
  const { portrait, title, education } = about
  const lastLine = title.length - 1

  return (
    <section id="about" className={styles.about}>
      <Container>
        <SectionLabel {...about.label} />
        <div className={styles.columns}>
          {/*
            TODO: portrait. This is a placeholder frame. To use a real photo,
            replace the monogram span with an <img> that fills the figure
            (width and height 100%, object-fit: cover) and give it alt text.
            The corner marks and the caption can stay on top or be removed.
          */}
          <figure className={styles.portrait}>
            <span aria-hidden="true" className={styles.monogram}>
              {portrait.monogram}
            </span>
            <Crosshair corner="tl" />
            <Crosshair corner="tr" />
            <Crosshair corner="bl" />
            <Crosshair corner="br" />
            <figcaption className={styles.caption}>
              <span>{portrait.caption}</span>
              <span>{portrait.ratio}</span>
            </figcaption>
          </figure>

          <div className={styles.content}>
            <h2 className={styles.title}>
              {title.map((line, i) => (
                <Fragment key={line}>
                  {/* A real space between lines, so the heading is not read out as one word. */}
                  {i > 0 && ' '}
                  <span className={styles.line}>
                    {line}
                    {i === lastLine && <span className={styles.period}>.</span>}
                  </span>
                </Fragment>
              ))}
            </h2>

            <div className={styles.bio}>
              <p className={styles.lede}>{about.lede}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            {about.toolkit.map((group) => (
              <div key={group.label} className={styles.group}>
                <span className={styles.groupLabel}>{group.label}</span>
                <div className={styles.chips}>
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </div>
            ))}

            <div className={styles.education}>
              <div className={styles.school}>
                <span className={styles.groupLabel}>{education.label}</span>
                <span className={styles.schoolName}>{education.school}</span>
                <span className={styles.degree}>{education.degree}</span>
              </div>
              <span className={styles.when}>{education.when}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
