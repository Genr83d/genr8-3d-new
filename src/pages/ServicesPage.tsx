import type { JSX } from 'react'
import { quoteLink } from '../data/business'
import { platforms } from '../data/digitalSolutions'
import { processSteps, services } from '../data/services'
import { coverSizes } from '../lib/photo'
import { Glyph } from '../components/ui/Glyph'
import { ButtonLink, Go, SiteLink } from '../components/ui/links'
import { PageHead } from '../components/ui/PageHead'
import { Photo } from '../components/ui/Photo'

export default function ServicesPage(): JSX.Element {
  return (
    <>
      <PageHead
        lines={['Cut, print,', 'engrave, build']}
        intro="Five fabrication services and a software team, all in one building. Choose the one your job needs, or let us combine them: one conversation, one quote, one team from first drawing to finished piece."
        aside={<ButtonLink to="/contact">Request a Quote</ButtonLink>}
      />
      <section className="t-dark svc-list" aria-label="Services">
        {services.map((service, index) => (
          <article key={service.slug} className={`svc-row wrap ${index % 2 ? 'is-flipped' : ''}`}>
            <SiteLink to={`/services/${service.slug}`} className="svc-photo" data-cursor="Open" aria-label={service.title}>
              <div data-reveal={index % 2 ? 'cut' : 'cut-up'}>
                <Photo src={service.hero.src} alt={service.hero.alt} focus={service.hero.focus} ratio={4 / 3} sizes={coverSizes(service.hero.src, 4 / 3, 100, 55)} className="zooms" />
              </div>
            </SiteLink>
            <div className="svc-copy">
              <span className="mono num mute">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="d-2">{service.title}</h2>
              <p className="lead">{service.shortDescription}</p>
              <p className="mono mute">{service.materials.join(' / ')}</p>
              <div className="svc-foot">
                <Go to={`/services/${service.slug}`}>{service.title}</Go>
                <Glyph slug={service.slug} />
              </div>
            </div>
          </article>
        ))}
        <article className="svc-row wrap is-flipped">
          <SiteLink to="/digital-solutions" className="svc-photo" data-cursor="Open" aria-label="Digital Solutions">
            <div data-reveal="cut"><Photo src={platforms[0].image.src} alt={platforms[0].image.alt} ratio={4 / 3} focus="0% 0%" sizes={coverSizes(platforms[0].image.src, 4 / 3, 100, 55)} className="zooms" /></div>
          </SiteLink>
          <div className="svc-copy">
            <span className="mono num mute">06</span>
            <h2 className="d-2">Digital Solutions</h2>
            <p className="lead">Custom software, business automation, school management systems, and websites.</p>
            <div className="svc-foot"><Go to="/digital-solutions">Digital Solutions</Go></div>
          </div>
        </article>
      </section>

      <section className="sec t-paper" aria-labelledby="flow-title">
        <div className="wrap">
          <h2 id="flow-title" className="d-2" data-reveal="lines"><span className="ln"><span>How a job</span></span> <span className="ln"><span>moves through</span></span></h2>
          <ol className="flow">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="mono num">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="d-3">{step.title}</h3>
                <p className="mute">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="flow-foot">
            <p className="lead">Looking for something ready-made? Clocks, badges, keyrings, signs, and furniture are in the product catalogue.</p>
            <div className="btn-row"><ButtonLink to="/products" variant="line">Browse Products</ButtonLink><ButtonLink to={quoteLink()}>Request a Quote</ButtonLink></div>
          </div>
        </div>
      </section>
    </>
  )
}
