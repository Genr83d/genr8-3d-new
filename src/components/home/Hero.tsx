import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react'
import { heroSlides } from '../../data/home'
import { useInView, useMediaQuery } from '../../lib/hooks'
import { heroSizes } from '../../lib/photo'
import { Icon } from '../ui/icons'
import { ButtonLink, Go } from '../ui/links'
import { Photo } from '../ui/Photo'

const HOLD = 7000

export function Hero(): JSX.Element {
  const root = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [chosenPause, setChosenPause] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const visible = useInView(root)
  // Reduced motion starts paused; the visitor's own choice always wins.
  const paused = chosenPause ?? reduced
  const running = !paused && visible && ready

  // The first photo ships in the HTML. The others join once the page is interactive.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 1200)
    return () => window.clearTimeout(id)
  }, [])

  const show = (next: number) => {
    if (next === index) return
    setPrevious(index)
    setIndex(next)
  }

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => {
      setPrevious(index)
      setIndex((index + 1) % heroSlides.length)
    }, HOLD)
    return () => window.clearTimeout(id)
  }, [running, index])

  const slide = heroSlides[index]
  const pad = (value: number) => String(value).padStart(2, '0')

  return (
    <section ref={root} className={`hero t-dark ${running ? '' : 'is-paused'}`} aria-labelledby="hero-title">
      <div className="hero-media">
        {heroSlides.map((item, itemIndex) => {
          if (itemIndex > 0 && !ready) return null
          const state = itemIndex === index ? 'in' : itemIndex === previous ? 'out' : 'idle'
          return (
            <div key={item.src} className="hero-slide" data-state={state} aria-hidden={itemIndex !== index}>
              <Photo src={item.src} alt={item.alt} focus={item.focus} ratio="fill" priority={itemIndex === 0} sizes={heroSizes(item.src, 100)} />
              {item.video && state === 'in' && !reduced ? (
                <video className="hero-video" autoPlay muted loop playsInline poster={item.src} aria-hidden="true">
                  {item.video.webm ? <source src={item.video.webm} type="video/webm" /> : null}
                  {item.video.mp4 ? <source src={item.video.mp4} type="video/mp4" /> : null}
                </video>
              ) : null}
            </div>
          )
        })}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="wrap hero-body">
        <h1 id="hero-title" className="hero-title enter">
          <span className="ln"><span style={{ '--i': 0 } as CSSProperties}>Designed. </span></span>
          <span className="ln hero-indent"><span style={{ '--i': 1 } as CSSProperties}>Engineered. </span></span>
          <span className="ln"><span style={{ '--i': 2 } as CSSProperties}>Made in <br className="hero-br" />Jamaica.</span></span>
        </h1>
        <div className="hero-side">
          <p className="hero-copy">Bring us a sketch, a photo, or just an idea, and hold the finished piece in your hands. CNC routing, laser cutting, 3D printing, and custom software, all from our workshop in Montego Bay.</p>
          <div className="hero-actions">
            <ButtonLink to="/contact">Request a Quote</ButtonLink>
            <Go to="/our-work">Explore Our Work</Go>
            <span className="hero-tour-m"><Go to="/factory-tour">Take a Factory Tour</Go></span>
          </div>
        </div>
      </div>

      <div className="wrap hero-rail">
        <p className="hero-now" aria-live="polite">
          <span className="mono num">{pad(index + 1)}</span>
          <span><strong>{slide.process}.</strong> <span className="mute">{slide.detail}</span></span>
        </p>
        <div className="hero-controls">
          <div className="hero-ticks" role="group" aria-label="Choose a photo">
            {heroSlides.map((item, itemIndex) => (
              <button key={item.src} type="button" className="hero-tick" aria-label={`Show ${item.process}`} aria-pressed={itemIndex === index} onClick={() => show(itemIndex)}>
                <i key={`${index}-${running}`} style={{ animationDuration: `${HOLD}ms` }} />
              </button>
            ))}
          </div>
          <span className="mono num mute hero-count" aria-hidden="true">{pad(index + 1)} / {pad(heroSlides.length)}</span>
          <button type="button" className="icon-btn" aria-label={paused ? 'Play the photo sequence' : 'Pause the photo sequence'} onClick={() => setChosenPause(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
        </div>
        <span className="hero-tour"><Go to="/factory-tour">Take a Factory Tour</Go></span>
      </div>
    </section>
  )
}
