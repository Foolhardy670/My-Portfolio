import type { ComponentType, ReactNode } from 'react'
import { projects, work, type Project, type ProjectId } from '../../content/site.ts'
import { Container } from '../layout/Container.tsx'
import { budgetChip, BudgetPreview, budgetStage } from '../previews/BudgetPreview.tsx'
import { FitFuelPreview, fitFuelStage } from '../previews/FitFuelPreview.tsx'
import { LuminPreview, luminStage } from '../previews/LuminPreview.tsx'
import { TaskBoardPreview, taskBoardStage } from '../previews/TaskBoardPreview.tsx'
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
  fitfuel: {
    Preview: FitFuelPreview,
    stage: fitFuelStage,
    chip: (label) => <StageChip tone="dark">{label}</StageChip>,
  },
  budget: {
    Preview: BudgetPreview,
    stage: budgetStage,
    chip: (label) => <StageChip className={budgetChip}>{label}</StageChip>,
  },
  tasks: {
    Preview: TaskBoardPreview,
    stage: taskBoardStage,
    chip: (label) => <StageChip tone="dark">{label}</StageChip>,
  },
  lumin: {
    Preview: LuminPreview,
    stage: luminStage,
    chip: (label) => <StageChip tone="tint">{label}</StageChip>,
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

/** (01) Work: the featured SLATE card, then projects 02 to 05 in a two-up grid. */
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
