import type { JSX } from 'react'
import { DIGITAL_SOLUTIONS_URL, digitalOfferings, digitalProcessSteps, platforms, websites } from '../data/digitalSolutions'
import { quoteLink } from '../data/business'
import { ButtonLink, Go, SiteLink } from '../components/ui/links'
import { PageHead } from '../components/ui/PageHead'
import { Photo } from '../components/ui/Photo'

export default function DigitalSolutionsPage(): JSX.Element {
  return (
    <>
      <PageHead
        tone="t-blue"
        lines={['We build', 'the systems', 'that power', 'businesses']}
        intro="For schools, businesses, and organisations that have outgrown spreadsheets and off-the-shelf tools: custom software, automation, and management systems designed around how you actually work."
        aside={<div className="btn-row"><ButtonLink to={DIGITAL_SOLUTIONS_URL}>Visit Digital Solutions</ButtonLink><ButtonLink to="#platforms" variant="line">See our platforms</ButtonLink></div>}
      />

      <section id="platforms" className="t-white sec" aria-label="Our platforms">
        <div className="wrap">
          <p className="lead mute mb-14">Two products we build and run ourselves. Both have live demos with fictional data, and nothing is saved after you sign out.</p>
          {platforms.map((platform, index) => (
            <article key={platform.name} className={`plat ${index % 2 ? 'is-flipped' : ''}`}>
              <figure className="plat-shot" data-reveal="cut"><Photo src={platform.image.src} alt={platform.image.alt} sizes="(min-width: 900px) 60vw, 100vw" /></figure>
              <div className="plat-copy">
                <h2 className="d-2">{platform.name}</h2>
                <p className="lead">{platform.text}</p>
                <dl className="facts">{platform.features.map((feature) => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.text}</dd></div>)}</dl>
                <div className="btn-row">{platform.links.map((link, linkIndex) => <ButtonLink key={link.href} to={link.href} variant={linkIndex ? 'line' : 'solid'}>{link.label}</ButtonLink>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="t-dark sec" aria-labelledby="build-title">
        <div className="wrap grid-12 ds-build">
          <h2 id="build-title" className="d-2" data-reveal="lines"><span className="ln"><span>What we</span></span> <span className="ln"><span>build</span></span></h2>
          <ul className="ds-list">
            {digitalOfferings.map((offering, index) => (
              <li key={offering.title}>
                <span className="mono num mute">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="d-3">{offering.title}</h3>
                <p className="mute">{offering.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="t-paper sec" aria-labelledby="ds-flow">
        <div className="wrap">
          <h2 id="ds-flow" className="d-2">How we work</h2>
          <ol className="flow">
            {digitalProcessSteps.map((step, index) => (
              <li key={step.title}><span className="mono num">{String(index + 1).padStart(2, '0')}</span><h3 className="d-3">{step.title}</h3><p className="mute">{step.description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="t-dark sec" aria-labelledby="sites-title">
        <div className="wrap grid-12 ds-build">
          <h2 id="sites-title" className="d-2">Websites<br />we've built</h2>
          <ul className="ds-sites">
            {websites.map((site) => (
              <li key={site.href}>
                <SiteLink to={site.href} className="ds-site"><span className="d-3">{site.name}</span><span className="mono mute">{site.kind}</span></SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="t-blue sec" aria-labelledby="ds-talk">
        <div className="wrap sd-quote">
          <h2 id="ds-talk" className="d-2">Tell us how you run. We'll build around it.</h2>
          <div>
            <p className="lead">See every service and demo on our Digital Solutions site, or start a conversation here.</p>
            <div className="btn-row mt-8"><ButtonLink to={quoteLink({ service: 'Digital Solutions' })}>Talk to us</ButtonLink><Go to={DIGITAL_SOLUTIONS_URL}>solutions.genr83d.com</Go></div>
          </div>
        </div>
      </section>
    </>
  )
}
