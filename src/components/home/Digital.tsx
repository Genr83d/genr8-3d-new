import type { JSX } from 'react'
import { DIGITAL_SOLUTIONS_URL, digitalOfferings, platforms } from '../../data/digitalSolutions'
import { ButtonLink, Go } from '../ui/links'
import { Photo } from '../ui/Photo'

export function Digital(): JSX.Element {
  const [pipeline, school] = platforms
  return (
    <section className="dig sec t-blue" aria-labelledby="dig-title">
      <div className="wrap dig-grid">
        <div className="dig-head">
          <p className="mono">GENR8-3D Digital Solutions</p>
          <h2 id="dig-title" className="d-1" data-reveal="lines">
            <span className="ln"><span>We develop</span></span> <span className="ln"><span style={{ '--i': 1 } as React.CSSProperties}>the software</span></span> <span className="ln"><span style={{ '--i': 2 } as React.CSSProperties}>too.</span></span>
          </h2>
          <p className="lead">The same team that cuts your signs builds the systems schools and workshops run on every day. Both platforms below are ours, and you can try either one right now.</p>
          <div className="btn-row">
            <ButtonLink to="/digital-solutions">Digital Solutions</ButtonLink>
            <ButtonLink to={DIGITAL_SOLUTIONS_URL} variant="line">solutions.genr83d.com</ButtonLink>
          </div>
        </div>
        <figure className="dig-shot dig-shot--a" data-reveal="cut">
          <Photo src={pipeline.image.src} alt={pipeline.image.alt} sizes="(min-width: 900px) 58vw, 100vw" />
          <figcaption><strong>{pipeline.name}.</strong> {pipeline.text} <Go to={pipeline.links[0].href}>Try the demo</Go></figcaption>
        </figure>
        <figure className="dig-shot dig-shot--b" data-reveal="cut">
          <Photo src={school.image.src} alt={school.image.alt} sizes="(min-width: 900px) 40vw, 100vw" />
          <figcaption><strong>{school.name}.</strong> {school.text} <Go to={school.links[0].href}>Try the demo</Go></figcaption>
        </figure>
        <ul className="dig-list">
          {digitalOfferings.map((offering) => (
            <li key={offering.title}><span className="d-4">{offering.title}</span><span>{offering.description}</span></li>
          ))}
          <li><span className="d-4">Websites and digital platforms</span><span>Sites for schools, studios, and businesses, including this one.</span></li>
        </ul>
      </div>
    </section>
  )
}
