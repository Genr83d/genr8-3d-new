import type { JSX } from 'react'
import { figures } from '../../data/home'
import { Go } from '../ui/links'
import { Photo } from '../ui/Photo'

export function Intro(): JSX.Element {
  return (
    <section className="intro sec t-paper" aria-labelledby="intro-title">
      <div className="wrap grid-12">
        <h2 id="intro-title" className="statement intro-statement" data-reveal="lines">
          <span className="ln"><span>We draw it, cut it, print it, </span></span>
          <span className="ln"><span style={{ '--i': 1 } as React.CSSProperties}>engrave it and finish it, </span></span>
          <span className="ln"><span style={{ '--i': 2 } as React.CSSProperties}>on our own machines </span></span>
          <span className="ln"><span style={{ '--i': 3 } as React.CSSProperties}>in Montego Bay.</span></span>
        </h2>
        <figure className="intro-figure">
          <div data-reveal="cut-up">
            <Photo src="/products/other/cabinet-angle.webp" alt="A twelve-drawer cabinet with engraved fronts, standing on the green workshop floor" sizes="(min-width: 900px) 34vw, 90vw" className="zooms" />
          </div>
          <figcaption className="mono mute">Twelve-drawer cabinet. Routed, engraved, and finished on site.</figcaption>
        </figure>
        <div className="intro-text">
          <p className="lead">
            GENR8-3D is an engineering, fabrication, and software company. Schools come to us for the prefect badges students
            wear with pride and the furniture their classrooms are built around. Businesses come for the sign above the door, the
            prototype that proves the idea, and the software that runs their day. Most jobs pass through more than one machine
            before they leave the building.
          </p>
          <dl className="figures">
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt className="mono mute">{figure.label}</dt>
                <dd className="d-1 num">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <Go to="/about">About the workshop</Go>
        </div>
      </div>
    </section>
  )
}
