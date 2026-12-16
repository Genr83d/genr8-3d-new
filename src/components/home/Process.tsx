import { useCallback, useRef, useState, type CSSProperties, type JSX } from 'react'
import { useScrollProgress } from '../../lib/hooks'
import { avifSet } from '../../lib/photo'
import {
  CABINET_VIEW, cabinetCasters, cabinetClip, cabinetFronts, cabinetHandles, cabinetInner, cabinetMarks, cabinetOutline,
} from './cabinet-drawing'

const PHOTO = '/products/other/cabinet-front.webp'

const stages = [
  { title: 'Concept', text: 'It starts as a rough idea: twelve drawers, one value engraved on each, on wheels so it can move.' },
  { title: 'Technical drawing', text: 'The sketch becomes a measured elevation. Every front, border, and handle position is fixed before any timber is cut.' },
  { title: 'Fabrication', text: 'The carcass is built and the drawer fronts are cut, then the mark and the words are engraved into each one.' },
  { title: 'Finishing', text: 'Oil brings the grain up. Handles, the brass-edged top, and the casters go on last.' },
  { title: 'Completed product', text: 'A finished piece, standing on our own workshop floor.' },
]

/** Where each stage begins, as a share of the section's scroll. */
const STARTS = [0, 0.14, 0.4, 0.66, 0.86]

/**
 * Concept to cabinet in one pinned frame. Scroll position drives a single CSS
 * variable; the drawing, the cut, the finish, and the room all read from it.
 */
export function Process(): JSX.Element {
  const section = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(4)
  const onProgress = useCallback((progress: number, element: HTMLElement) => {
    element.style.setProperty('--p', progress.toFixed(4))
    let next = 0
    STARTS.forEach((start, index) => { if (progress >= start) next = index })
    setStage(next)
  }, [])
  useScrollProgress(section, 'pin', onProgress)

  const draw = (index: number) => ({ '--i': index } as CSSProperties)

  return (
    <section ref={section} className="proc t-dark" aria-labelledby="proc-title">
      <div className="proc-pin">
        <div className="wrap proc-grid">
          <div className="proc-copy">
            <h2 id="proc-title" className="d-2">From drawing<br />to finished part</h2>
            <ol className="proc-steps">
              {stages.map((item, index) => (
                <li key={item.title} className={index === stage ? 'is-current' : index < stage ? 'is-done' : ''} aria-current={index === stage ? 'step' : undefined}>
                  <span className="mono num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="proc-step-title">{item.title}</span>
                </li>
              ))}
            </ol>
            <p className="proc-text" aria-live="polite">{stages[stage].text}</p>
          </div>

          <figure className="proc-stage">
            <div className="proc-room">
              <picture>
                <source type="image/avif" srcSet={avifSet(PHOTO)} sizes="(min-width: 900px) 40vw, 80vw" />
                <img src={PHOTO} alt="The finished twelve-drawer cabinet on the workshop floor" loading="lazy" decoding="async" width={1080} height={1350} />
              </picture>
            </div>
            <div className="proc-cut" aria-hidden="true">
              <div className="proc-piece" style={{ clipPath: cabinetClip }}>
                <img src={PHOTO} alt="" loading="lazy" decoding="async" width={1080} height={1350} />
                <img src={PHOTO} alt="" loading="lazy" decoding="async" width={1080} height={1350} />
              </div>
            </div>
            <span className="proc-tool" aria-hidden="true" />
            <svg className="proc-sketch" viewBox={CABINET_VIEW} aria-hidden="true">
              <filter id="pencil"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="9" /></filter>
              <g filter="url(#pencil)">
                {cabinetOutline.map((d) => <path key={d} d={d} />)}
                {cabinetFronts.map((d) => <path key={d} d={d} />)}
                <path d="M120 60 L960 64 M140 1230 L940 1226" />
              </g>
            </svg>
            <svg className="proc-draw" viewBox={CABINET_VIEW} aria-hidden="true">
              <g className="proc-g1">{cabinetOutline.map((d, index) => <path key={d} d={d} pathLength={1} style={draw(index)} />)}</g>
              <g className="proc-g2">{cabinetFronts.map((d, index) => <path key={d} d={d} pathLength={1} style={draw(index)} />)}</g>
              <g className="proc-g3">
                {cabinetInner.map((d, index) => <path key={d} d={d} pathLength={1} style={draw(index)} />)}
                {cabinetHandles.map((d) => <path key={d} d={d} pathLength={1} />)}
                {cabinetMarks.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={20} pathLength={1} />)}
                {cabinetCasters.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={22} pathLength={1} />)}
              </g>
              <g className="proc-dims">
                <path d="M163 1268V1300M912 1268V1300M163 1284H912" pathLength={1} />
                <path d="M988 76H1020M988 1214H1020M1004 76V1214" pathLength={1} />
                <path d="M60 106H92M60 285H92M76 106V285" pathLength={1} />
                <text x="537" y="1328">W</text><text x="1040" y="652">H</text><text x="44" y="202">h</text>
              </g>
            </svg>
            <figcaption className="mono">Drawing traced from the finished cabinet</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
