import { useState, type JSX } from 'react'
import { capabilityIndex } from '../../data/services'
import { coverSizes } from '../../lib/photo'
import { Icon } from '../ui/icons'
import { Go, SiteLink } from '../ui/links'
import { Photo } from '../ui/Photo'

/** The numbered index. Pointer and keyboard pick the preview on wide screens; on phones each row opens in place. */
export function Capabilities(): JSX.Element {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="caps sec t-dark" aria-labelledby="caps-title">
      <div className="wrap">
        <div className="caps-head">
          <h2 id="caps-title" className="d-2" data-reveal="lines"><span className="ln"><span>What the</span></span> <span className="ln"><span style={{ '--i': 1 } as React.CSSProperties}>workshop does</span></span></h2>
          <p className="mute caps-intro">Six disciplines under one roof, so your job never has to be handed to another company. Most jobs use two or three of them.</p>
        </div>
        <div className="caps-body">
          <ol className="caps-list">
            {capabilityIndex.map((item, index) => (
              <li key={item.to} className={`caps-row ${active === index ? 'is-active' : ''}`}>
                <SiteLink to={item.to} className="caps-link" onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
                  <span className="mono num caps-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="caps-title">{item.title}</span>
                  <span className="caps-text mute">{item.text}</span>
                  <Icon name="arrow" size={32} />
                </SiteLink>
                <button type="button" className="caps-toggle" aria-expanded={open === index} aria-controls={`cap-${index}`} onClick={() => setOpen(open === index ? null : index)}>
                  <span className="mono num caps-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="caps-title">{item.title}</span>
                  <Icon name={open === index ? 'minus' : 'plus'} size={24} />
                </button>
                <div id={`cap-${index}`} className="caps-panel" hidden={open !== index}>
                  <Photo src={item.image.src} alt={item.image.alt} focus={item.image.focus} ratio={4 / 3} sizes={coverSizes(item.image.src, 4 / 3, 92)} />
                  <p>{item.text}</p>
                  <Go to={item.to}>{item.title}</Go>
                </div>
              </li>
            ))}
          </ol>
          <div className="caps-view" aria-hidden="true">
            {capabilityIndex.map((item, index) => (
              <div key={item.to} className={`caps-shot ${active === index ? 'is-shown' : ''}`}>
                <Photo src={item.image.src} alt="" focus={item.image.focus} ratio="fill" sizes={coverSizes(item.image.src, 4 / 5, 40)} />
              </div>
            ))}
            <span className="mono caps-caption">{capabilityIndex[active].title}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
