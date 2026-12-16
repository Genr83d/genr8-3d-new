import { useState, type JSX } from 'react'
import { useParams } from 'react-router-dom'
import { quoteLink } from '../data/business'
import { getProduct } from '../data/products'
import { getProject, kindLabel, projects } from '../data/projects'
import { getService } from '../data/services'
import { Lightbox } from '../components/ui/Lightbox'
import { Lines } from '../components/ui/Lines'
import { ButtonLink, Go, SiteLink } from '../components/ui/links'
import { Photo } from '../components/ui/Photo'
import NotFoundPage from './NotFoundPage'

export default function ProjectPage(): JSX.Element {
  const { slug } = useParams()
  const project = getProject(slug)
  const [viewing, setViewing] = useState<number | null>(null)
  if (!project) return <NotFoundPage />

  const [lead, ...rest] = project.images
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const product = getProduct(project.product)
  const isSoftware = project.kind === 'software'

  return (
    <>
      <article className="t-dark">
        <header className="wrap page-top pj-head">
          <div className="page-crumb mono"><SiteLink to="/our-work" className="text-link">Our work</SiteLink> / {kindLabel(project.kind)}</div>
          <Lines as="h1" enter lines={[project.title]} className="d-1" />
        </header>
        <div className="wrap">
          <button type="button" className="pj-lead" onClick={() => setViewing(0)} data-cursor="Enlarge" aria-label={`Enlarge photo: ${lead.alt}`}>
            <Photo src={lead.src} alt={lead.alt} priority sizes="100vw" fit={isSoftware ? 'contain' : 'cover'} ratio={isSoftware ? undefined : 16 / 9} focus={lead.focus} style={{ viewTransitionName: 'piece' }} className={isSoftware ? 'pj-screen' : ''} />
          </button>
        </div>
        <div className="wrap grid-12 sec pj-body">
          <p className="statement pj-text">{project.description}</p>
          <dl className="facts pj-facts">
            <div><dt>Process</dt><dd>{project.process}</dd></div>
            {project.material ? <div><dt>Material</dt><dd>{project.material}</dd></div> : null}
            {project.madeFor ? <div><dt>Made for</dt><dd>{project.madeFor}</dd></div> : null}
            <div>
              <dt>Services</dt>
              <dd className="pj-services">
                {project.services.map((service) => service === 'digital-solutions'
                  ? <SiteLink key={service} to="/digital-solutions" className="text-link">Digital Solutions</SiteLink>
                  : <SiteLink key={service} to={`/services/${service}`} className="text-link">{getService(service)?.title}</SiteLink>)}
              </dd>
            </div>
          </dl>
          <div className="pj-actions">
            {project.links?.map((link) => <ButtonLink key={link.href} to={link.href} variant="line">{link.label}</ButtonLink>)}
            {product ? <ButtonLink to={`/products/${product.id}`} variant="line">Order one: {product.name}</ButtonLink> : null}
            <ButtonLink to={quoteLink({ about: `Something like ${project.title}` })}>Request something similar</ButtonLink>
          </div>
        </div>
        {rest.length ? (
          <div className="wrap pj-more">
            {rest.map((image, index) => (
              <button key={image.src} type="button" onClick={() => setViewing(index + 1)} data-cursor="Enlarge" aria-label={`Enlarge photo: ${image.alt}`}>
                <div data-reveal="cut"><Photo src={image.src} alt={image.alt} sizes="(min-width: 900px) 60vw, 100vw" /></div>
              </button>
            ))}
          </div>
        ) : null}
      </article>
      <nav className="t-graphite pj-next" aria-label="Next project">
        <SiteLink to={`/our-work/${next.slug}`} className="wrap pj-next-link">
          <span className="mono mute">Next project</span>
          <span className="d-1">{next.title}</span>
        </SiteLink>
        <div className="wrap pb-8"><Go to="/our-work">All our work</Go></div>
      </nav>
      {viewing !== null ? <Lightbox images={project.images} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} /> : null}
    </>
  )
}
