import { useState, type JSX } from 'react'
import { testimonials } from '../../data/testimonials'
import { Icon } from '../ui/icons'

/** One quotation at a time, chosen by the visitor. Nothing rotates by itself. */
export function Testimonials(): JSX.Element {
  const [index, setIndex] = useState(0)
  const quote = testimonials[index]
  const go = (step: number) => setIndex((index + step + testimonials.length) % testimonials.length)
  return (
    <section className="quotes sec t-paper" aria-labelledby="quotes-title">
      <div className="wrap grid-12">
        <div className="quotes-side">
          <h2 id="quotes-title" className="d-3">Said by the people we make for</h2>
          <ul className="quotes-index">
            {testimonials.map((item, itemIndex) => (
              <li key={item.id}>
                <button type="button" aria-pressed={itemIndex === index} onClick={() => setIndex(itemIndex)}>
                  <span className="mono num">{String(itemIndex + 1).padStart(2, '0')}</span>
                  <span>{item.company}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <figure className="quotes-main" aria-live="polite">
          <blockquote key={quote.id} className="quotes-text"><p>&ldquo;{quote.quote}&rdquo;</p></blockquote>
          <figcaption className="quotes-by">
            <span><strong>{quote.name}</strong><br /><span className="mute">{quote.role}, {quote.company}</span></span>
            <span className="quotes-nav">
              <button type="button" className="icon-btn" aria-label="Previous quotation" onClick={() => go(-1)}><Icon name="left" /></button>
              <span className="mono num">{index + 1} / {testimonials.length}</span>
              <button type="button" className="icon-btn" aria-label="Next quotation" onClick={() => go(1)}><Icon name="arrow" /></button>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
