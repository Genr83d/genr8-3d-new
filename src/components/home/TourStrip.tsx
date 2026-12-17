import { useEffect, useRef, useState, type JSX, type PointerEvent } from 'react'
import { ButtonLink } from '../ui/links'

const STRIP = { avif: '/avif/media/workshop/strip-2048.avif', avifLarge: '/avif/media/workshop/strip-4096.avif', webp: '/media/workshop/strip.webp' }

/**
 * The 360° render unrolled into a band that can be dragged sideways, with a
 * mouse or a finger. It stays still otherwise. The real viewer loads on its own page.
 */
export function TourStrip(): JSX.Element {
  const section = useRef<HTMLElement>(null)
  const band = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; offset: number } | null>(null)
  const offset = useRef(0)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = section.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect() } }, { rootMargin: '100% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !band.current) return
    offset.current = drag.current.offset + (event.clientX - drag.current.x)
    band.current.style.setProperty('--pan', `${offset.current.toFixed(1)}px`)
  }

  return (
    <section ref={section} className="tour t-dark" aria-labelledby="tour-title">
      <div className="tour-frame">
        <div
          ref={band}
          className="tour-band"
          data-cursor="Drag"
          style={near ? { backgroundImage: `image-set(url("${STRIP.avif}") type("image/avif") 1x, url("${STRIP.avifLarge}") type("image/avif") 2x, url("${STRIP.webp}") type("image/webp") 1x)` } : undefined}
          onPointerDown={(event) => {
            // Vertical swipes stay with the page (touch-action: pan-y); sideways ones turn the view.
            drag.current = { x: event.clientX, offset: offset.current }
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={move}
          onPointerUp={() => { drag.current = null }}
          onPointerCancel={() => { drag.current = null }}
          role="img"
          aria-label="Panoramic render of the GENR8-3D workshop floor: the CNC router, spiral staircase, roller door, lathe, and laser cutters"
        />
        <span className="mono tour-hint" aria-hidden="true">&larr; Drag to look around &rarr;</span>
        <span className="mono tour-note">360° render of our workshop, built from the building's own 3D model</span>
      </div>
      <div className="wrap tour-copy">
        <h2 id="tour-title" className="d-1" data-reveal="lines"><span className="ln"><span>Walk the</span></span> <span className="ln"><span style={{ '--i': 1 } as React.CSSProperties}>floor</span></span></h2>
        <div className="tour-side">
          <p className="lead">Stand beside the router, look down from the mezzanine, and step into the 3D printing room: the room where your job gets made. Ten stops, two floors, in 360°.</p>
          <div className="btn-row">
            <ButtonLink to="/factory-tour">Enter the Factory</ButtonLink>
            <ButtonLink to="/contact?about=A%20visit%20to%20the%20workshop" variant="line">Arrange a real visit</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
