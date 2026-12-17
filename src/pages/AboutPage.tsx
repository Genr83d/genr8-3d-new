import type { JSX } from 'react'
import { business, links } from '../data/business'
import { ButtonLink, Go } from '../components/ui/links'
import { PageHead } from '../components/ui/PageHead'
import { Photo } from '../components/ui/Photo'

const values = [
  { title: 'Innovation', detail: 'We keep refining our tooling, workflows, and software to raise the quality of what we build and how quickly we build it.' },
  { title: 'Quality', detail: 'Every project is delivered to a practical production standard, with clear checkpoints along the way.' },
  { title: 'Education', detail: 'Knowledge sharing is part of the work: mentorship, training, and showing clients how their piece was made.' },
  { title: 'Community', detail: 'We support local creators, schools, and startups with access to modern fabrication.' },
]

const floor = [
  { title: 'CNC router', detail: 'Large-format, under the mezzanine.' },
  { title: 'Laser cutters', detail: 'Along the east wall, each with its own extraction.' },
  { title: 'Lathe', detail: 'Beside the lasers on the production floor.' },
  { title: '3D printers', detail: 'In a room of their own upstairs.' },
  { title: 'Meeting room', detail: 'Where we sit down with clients and run training.' },
]

export default function AboutPage(): JSX.Element {
  return (
    <>
      <PageHead
        tone="t-paper"
        lines={['A workshop', 'in Montego Bay']}
        intro="GENR8-3D started as a local fabrication lab and grew into a production partner for schools and businesses, bringing manufacturing, software, and training together under one roof."
      />
      <section className="t-paper sec ab-story" aria-label="Our story">
        <div className="wrap grid-12">
          <figure className="ab-photo" data-reveal="cut-up">
            <Photo src="/media/workshop/overlook.webp" alt="3D model of the GENR8-3D workshop seen from the mezzanine walkway, looking down to the roller door" sizes="(min-width: 900px) 58vw, 100vw" />
            <figcaption className="mono mute">The workshop, from the mezzanine. Rendered from our 3D model of the building.</figcaption>
          </figure>
          <div className="ab-text">
            <p className="statement">We built GENR8-3D to close the gap between an idea and something you can hold.</p>
            <p className="lead">The studio sits where engineering discipline meets creative prototyping. Design, machining, finishing, and software happen in the same building, so a job does not have to be handed between companies to get finished.</p>
            <Go to="/our-work">See what we've made</Go>
          </div>
        </div>
      </section>

      <section className="t-dark sec" aria-labelledby="floor-title">
        <div className="wrap grid-12 ab-floor">
          <div>
            <h2 id="floor-title" className="d-2" data-reveal="lines"><span className="ln"><span>On the</span></span> <span className="ln"><span>floor</span></span></h2>
            <p className="lead mute mt-6">Two floors, with the machines downstairs and the printers, offices, and meeting room above.</p>
            <div className="mt-8"><ButtonLink to="/factory-tour">Take the 360° tour</ButtonLink></div>
          </div>
          <ul className="ab-list">
            {floor.map((item, index) => (
              <li key={item.title}><span className="mono num mute">{String(index + 1).padStart(2, '0')}</span><span className="d-3">{item.title}</span><span className="mute">{item.detail}</span></li>
            ))}
          </ul>
          <div className="ab-views">
            <Photo src="/media/workshop/cnc-router.webp" alt="3D model of the CNC router under the mezzanine" sizes="(min-width: 900px) 33vw, 100vw" />
            <Photo src="/media/workshop/lathe-and-lasers.webp" alt="3D model of the lathe and laser cutters, seen from the mezzanine gallery" sizes="(min-width: 900px) 33vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="t-white sec" aria-labelledby="values-title">
        <div className="wrap grid-12 ab-values">
          <h2 id="values-title" className="d-2">How we operate</h2>
          <dl className="ab-values-list">
            {values.map((value) => <div key={value.title}><dt className="d-3">{value.title}</dt><dd className="mute">{value.detail}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="t-paper sec" aria-labelledby="visit-title">
        <div className="wrap grid-12 ab-visit">
          <h2 id="visit-title" className="d-2">Visit us</h2>
          <address className="lead">{business.address.map((line) => <span key={line} className="block">{line}</span>)}</address>
          <p className="lead">{business.hours}<br /><span className="mute">{business.closed}</span></p>
          <div className="ab-visit-links">
            <ButtonLink to="/contact?about=A%20visit%20to%20the%20workshop">Arrange a Visit</ButtonLink>
            <Go to={links.academy}>Training at GENR8-3D Academy</Go>
          </div>
        </div>
      </section>
    </>
  )
}
