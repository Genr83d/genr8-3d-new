import type { JSX } from 'react'
import { useSearchParams, useViewTransitionState } from 'react-router-dom'
import { kindLabel, projectKinds, projects } from '../data/projects'
import { PageHead } from '../components/ui/PageHead'
import { Photo } from '../components/ui/Photo'
import { SiteLink } from '../components/ui/links'
import type { Project, ProjectKind } from '../types/content'

/** Widths cycle so no two neighbours sit the same way. */
const rhythm = ['wk-wide', 'wk-tall', 'wk-mid', 'wk-mid wk-drop', 'wk-tall', 'wk-wide']
const ratios = [16 / 10, 4 / 5, 1, 4 / 3, 4 / 5, 16 / 10]

function ProjectTile({ project, index }: { project: Project; index: number }): JSX.Element {
  const to = `/our-work/${project.slug}`
  const travelling = useViewTransitionState(to)
  const image = project.images[0]
  return (
    <SiteLink to={to} className={`tile wk ${rhythm[index % rhythm.length]}`} data-cursor="View">
      <Photo src={image.src} alt={image.alt} ratio={ratios[index % ratios.length]} sizes="(min-width: 900px) 50vw, 100vw" className="zooms" style={travelling ? { viewTransitionName: 'piece' } : undefined} />
      <span className="tile-meta">
        <span className="tile-title">{project.title}</span>
        <span className="mono mute">{kindLabel(project.kind)}</span>
      </span>
      <span className="mute wk-summary">{project.summary}</span>
    </SiteLink>
  )
}

export default function WorkPage(): JSX.Element {
  const [params, setParams] = useSearchParams()
  const kind = params.get('kind') as ProjectKind | null
  const active = projectKinds.some((item) => item.id === kind) ? kind : null
  const shown = active ? projects.filter((project) => project.kind === active) : projects

  return (
    <>
      <PageHead
        lines={['Our work']}
        intro="Furniture, signs, badges, printed machines, and software. Every photograph here is a finished piece that left our workshop. Picture yours among them."
      />
      <section className="t-dark work-page" aria-label="Projects">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter by kind of work">
            <button type="button" aria-pressed={!active} onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>All<sup>{projects.length}</sup></button>
            {projectKinds.map((item) => (
              <button key={item.id} type="button" aria-pressed={active === item.id} onClick={() => setParams({ kind: item.id }, { replace: true, preventScrollReset: true })}>
                {item.label}<sup>{projects.filter((project) => project.kind === item.id).length}</sup>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
          <div key={active ?? 'all'} className="wk-grid">
            {shown.map((project, index) => <ProjectTile key={project.slug} project={project} index={index} />)}
          </div>
        </div>
      </section>
    </>
  )
}
