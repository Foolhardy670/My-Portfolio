import type { ComponentType, ReactNode } from 'react'
import { projects, work, type Project, type ProjectId } from '../../content/site.ts'
import { Container } from '../layout/Container.tsx'
import { LuminPreview, luminStage } from '../previews/LuminPreview.tsx'
import { RedlineSystemPreview, redlineStage } from '../previews/RedlineSystemPreview.tsx'
import { SectionLabel } from '../ui/SectionLabel.tsx'
import { StageChip } from '../ui/StageChip.tsx'
import { FeaturedProject } from './FeaturedProject.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { SectionHeading } from './SectionHeading.tsx'
import styles from './Work.module.css'

interface Presentation {
  /** The mock-up drawn on the stage. */
  Preview: ComponentType
  /** Stage background class, from the preview. */
  stage: string
  /** Builds the corner chip in the colourway that suits this stage. */
  chip: (label: string) => ReactNode
}

/** How each project in the grid is shown. The copy itself lives in content/site.ts. */
const PRESENTATION: Record<ProjectId, Presentation> = {
  lumin: {
    Preview: LuminPreview,
    stage: luminStage,
    chip: (label) => <StageChip tone="tint">{label}</StageChip>,
  },
  redline: {
    Preview: RedlineSystemPreview,
    stage: redlineStage,
    chip: (label) => <StageChip tone="ink">{label}</StageChip>,
  },
}

function GridCard({ project }: { project: Project }) {
  const { Preview, stage, chip } = PRESENTATION[project.id]
  return (
    <ProjectCard project={project} stageClassName={stage} chip={chip(project.chip)}>
      <Preview />
    </ProjectCard>
  )
}

/** (01) Work: the featured SLATE card, then projects 02 and 03 in a two-up grid. */
export function Work() {
  return (
    <section id="work" className={styles.work}>
      <Container>
        <SectionLabel {...work.label} />
        <SectionHeading lines={work.title} intro={work.intro} introWidth={440} />
        <FeaturedProject />
        <div className={styles.grid}>
          {projects.map((project) => (
            <GridCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  )
}
