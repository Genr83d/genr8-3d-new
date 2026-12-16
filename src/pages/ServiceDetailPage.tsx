import { useState, type JSX } from 'react'
import { useParams } from 'react-router-dom'
import { quoteLink, whatsappAbout } from '../data/business'
import { projects } from '../data/projects'
import { getService, services } from '../data/services'
import { coverSizes, heroSizes } from '../lib/photo'
import { WorkTile } from '../components/home/FeaturedWork'
import { Glyph } from '../components/ui/Glyph'
import { WhatsAppIcon } from '../components/ui/icons'
import { Lightbox } from '../components/ui/Lightbox'
import { Lines } from '../components/ui/Lines'
import { ButtonLink, Go, SiteLink } from '../components/ui/links'
import { Photo } from '../components/ui/Photo'
import type { Service } from '../types/content'
import NotFoundPage from './NotFoundPage'

/** Each service opens differently: on its machine, on its drawing, or on the finished piece. */
const heroStyle: Record<Service['slug'], 'bleed' | 'split' | 'paper'> = {
  'laser-engraving': 'bleed',
  '3d-printing': 'bleed',
  '3d-modeling': 'bleed',
  'cnc-routing': 'split',
  'custom-fabrication': 'paper',
}

function ServiceHero({ service }: { service: Service }): JSX.Element {
  const style = heroStyle[service.slug]
  const crumb = <SiteLink to="/services" className="text-link">Services</SiteLink>
  if (style === 'bleed') {
    return (
      <header className="sd-bleed t-dark">
        <Photo src={service.hero.src} alt={service.hero.alt} focus={service.hero.focus} ratio="fill" priority sizes={heroSizes(service.hero.src, 92)} className="enter-cut" />
        <div className="sd-bleed-shade" aria-hidden="true" />
        <div className="wrap sd-bleed-body">
          <div className="page-crumb mono">{crumb}</div>
          <Lines as="h1" enter lines={service.lines} className="d-1 sd-title" />
          <p className="lead">{service.shortDescription}</p>
        </div>
      </header>
    )
  }
  return (
    <header className={`sd-split ${style === 'paper' ? 't-paper' : 't-dark'}`}>
      <div className="wrap page-top sd-split-grid">
        <div>
          <div className="page-crumb mono">{crumb}</div>
          <Lines as="h1" enter lines={service.lines} className="d-1 sd-title" />
          <p className="lead mt-8">{service.shortDescription}</p>
        </div>
        <Photo src={service.hero.src} alt={service.hero.alt} focus={service.hero.focus} ratio={4 / 5} priority sizes={coverSizes(service.hero.src, 4 / 5, 100, 42)} className="enter-cut" />
      </div>
    </header>
  )
}

export default function ServiceDetailPage(): JSX.Element {
  const { slug } = useParams()
  const service = getService(slug)
  const [viewing, setViewing] = useState<number | null>(null)
  if (!service) return <NotFoundPage />

  const related = projects.filter((project) => project.services.includes(service.slug)).slice(0, 3)
  const others = services.filter((item) => item.slug !== service.slug)
  const index = services.indexOf(service)

  return (
    <>
      <ServiceHero service={service} />

      <section className="sec t-dark" aria-label="About this service">
        <div className="wrap grid-12 sd-intro">
          <p className="statement sd-statement">{service.fullDescription}</p>
          <div className="sd-glyph"><Glyph slug={service.slug} /><span className="mono mute num">{String(index + 1).padStart(2, '0')} / {service.title}</span></div>
        </div>
      </section>

      <section className="sec t-graphite" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="d-3 mb-10">How a job runs</h2>
          <ol className="flow flow--3">
            {service.steps.map((step, stepIndex) => (
              <li key={step.title}>
                <span className="mono num">{String(stepIndex + 1).padStart(2, '0')}</span>
                <h3 className="d-3">{step.title}</h3>
                <p className="mute">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec t-paper" aria-labelledby="materials-title">
        <div className="wrap grid-12 sd-spec">
          <div className="sd-materials">
            <h2 id="materials-title" className="mono mute">{service.slug === '3d-modeling' ? 'File formats' : 'Materials'}</h2>
            <ul className="d-2">{service.materials.map((material) => <li key={material}>{material}</li>)}</ul>
          </div>
          <dl className="facts sd-facts">
            <div><dt>Capabilities</dt><dd>{service.capabilities.join(', ')}</dd></div>
            <div><dt>Good for</dt><dd>{service.useCases.join(', ')}</dd></div>
            <div><dt>Bring us</dt><dd>A sketch, a photo, a drawing, or a finished file. Quantities from one piece upward.</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec t-white" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className="d-3 mb-10">{service.title} in the workshop</h2>
          <div className="sd-gallery">
            {[service.hero, ...service.gallery].slice(1).map((picture, pictureIndex) => {
              const ratio = pictureIndex === 0 ? 3 / 2 : 4 / 5
              const sizes = coverSizes(picture.src, ratio, 100, pictureIndex === 0 ? 55 : 33)
              return (
                <button key={picture.src} type="button" className={`sd-shot sd-shot--${pictureIndex}`} onClick={() => setViewing(pictureIndex + 1)} data-cursor="Enlarge" aria-label={`Enlarge: ${picture.alt}`}>
                  <div data-reveal="cut"><Photo src={picture.src} alt={picture.alt} focus={picture.focus} ratio={ratio} sizes={sizes} className="zooms" /></div>
                  <span className="mono mute">{picture.alt}</span>
                </button>
              )
            })}
          </div>
          {related.length ? (
            <div className="sd-related">
              <div className="sd-related-head"><h2 className="d-3">Finished with {service.title.toLowerCase()}</h2><Go to="/our-work">All our work</Go></div>
              <div className="sd-related-grid">
                {related.map((project) => <WorkTile key={project.slug} project={project} ratio={4 / 5} sizes="(min-width: 900px) 30vw, 90vw" />)}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="sec t-blue" aria-labelledby="sd-quote">
        <div className="wrap sd-quote">
          <h2 id="sd-quote" className="d-2">Send us the job</h2>
          <div>
            <p className="lead">Files, quantities, and a date. We reply with how we would make it and what it costs.</p>
            <div className="btn-row mt-8">
              <ButtonLink to={quoteLink({ service: service.name })}>Request a Quote</ButtonLink>
              <SiteLink to={whatsappAbout(service.title)} className="btn btn--line"><span>WhatsApp</span><WhatsAppIcon /></SiteLink>
            </div>
          </div>
        </div>
      </section>

      <nav className="t-dark sd-next" aria-label="Other services">
        <ul className="wrap">
          {others.map((item) => (
            <li key={item.slug}><SiteLink to={`/services/${item.slug}`} className="sd-next-link"><span className="d-3">{item.title}</span></SiteLink></li>
          ))}
        </ul>
      </nav>

      {viewing !== null ? <Lightbox images={[service.hero, ...service.gallery]} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} /> : null}
    </>
  )
}
