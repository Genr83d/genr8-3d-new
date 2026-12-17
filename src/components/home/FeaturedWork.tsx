import type { JSX } from 'react'
import { getProject } from '../../data/projects'
import { instagram } from '../../data/business'
import type { Project } from '../../types/content'
import { Go, SiteLink } from '../ui/links'
import { Photo } from '../ui/Photo'

const picks = ['carved-cedar-bed', 'printed-rc-truck', 'hungry-herbie-sign', 'prefect-badges', 'one-love-clock', 'miniature-lathe']

export function WorkTile({ project, sizes, ratio, className = '' }: { project: Project; sizes: string; ratio?: number; className?: string }): JSX.Element {
  const image = project.images[0]
  return (
    <SiteLink to={`/our-work/${project.slug}`} className={`tile ${className}`} data-cursor="View">
      <div data-reveal="cut">
        <Photo src={image.src} alt={image.alt} focus={image.focus} ratio={ratio} sizes={sizes} className="zooms" />
      </div>
      <span className="tile-meta">
        <span className="tile-title">{project.title}</span>
        <span className="mono mute">{project.process}{project.material ? ` / ${project.material}` : ''}</span>
      </span>
    </SiteLink>
  )
}

export function FeaturedWork(): JSX.Element {
  const items = picks.map(getProject).filter((project): project is Project => Boolean(project))
  return (
    <section className="work sec t-white" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-head">
          <h2 id="work-title" className="d-1" data-reveal="lines"><span className="ln"><span>Made in</span></span> <span className="ln"><span style={{ '--i': 1 } as React.CSSProperties}>Montego Bay</span></span></h2>
          <p className="lead mute">Beds, badges, signs, and printed machines, each one made for someone who cared how it turned out. Every photograph here is a real piece that left our workshop.</p>
        </div>
        <div className="work-grid">
          <WorkTile project={items[0]} className="w-a" ratio={1} sizes="(min-width: 900px) 50vw, 100vw" />
          <WorkTile project={items[1]} className="w-b" ratio={16 / 10} sizes="(min-width: 900px) 42vw, 100vw" />
          <WorkTile project={items[2]} className="w-c" ratio={4 / 5} sizes="(min-width: 900px) 30vw, 70vw" />
          <WorkTile project={items[3]} className="w-d" ratio={4 / 3} sizes="(min-width: 900px) 48vw, 100vw" />
          <WorkTile project={items[4]} className="w-e" ratio={4 / 3} sizes="(min-width: 900px) 36vw, 80vw" />
          <WorkTile project={items[5]} className="w-f" ratio={3 / 2} sizes="(min-width: 900px) 44vw, 100vw" />
        </div>
        <div className="work-foot"><Go to={instagram.href}>{`More on Instagram ${instagram.handle}`}</Go><Go to="/our-work">See all our work</Go></div>
      </div>
    </section>
  )
}
