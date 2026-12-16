import { useEffect, useRef, useState, type JSX, type KeyboardEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { links } from '../../data/business'
import { capabilityIndex } from '../../data/services'
import { productCategories, products } from '../../data/products'
import { opensLight } from '../../lib/tone'
import { Icon } from '../ui/icons'
import { ButtonLink, SiteLink } from '../ui/links'
import { Logo } from '../ui/Logo'
import { Photo } from '../ui/Photo'
import { MobileMenu } from './MobileMenu'

type Panel = 'services' | 'products'
type PanelItem = { to: string; title: string; image: { src: string; alt: string; focus?: string } }

const panels: Record<Panel, PanelItem[]> = {
  services: capabilityIndex,
  products: productCategories.flatMap((category) => {
    const lead = products.find((product) => product.category === category.id && product.image)
    return lead?.image ? [{ to: `/products?line=${category.id}`, title: category.label, image: { src: lead.image, alt: '' } }] : []
  }),
}

const nav: { to: string; label: string; panel?: Panel }[] = [
  { to: '/services', label: 'Services', panel: 'services' },
  { to: '/products', label: 'Products', panel: 'products' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/digital-solutions', label: 'Digital Solutions' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function MegaPanel({ id, onLeave }: { id: Panel; onLeave: () => void }): JSX.Element {
  const items = panels[id]
  const [shown, setShown] = useState(0)
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>('a')]
    const next = all[all.indexOf(document.activeElement as HTMLElement) + (event.key === 'ArrowDown' ? 1 : -1)]
    if (next) { event.preventDefault(); next.focus() }
  }
  return (
    <div id={`mega-${id}`} className="mega t-dark" onKeyDown={onKeyDown}>
      <div className="wrap mega-grid">
        <ul className="mega-list">
          {items.map((item, index) => (
            <li key={item.to}>
              <SiteLink to={item.to} onClick={onLeave} onFocus={() => setShown(index)} onPointerEnter={() => setShown(index)} className={`mega-item d-3 ${shown === index ? 'is-shown' : ''}`}>
                <span>{item.title}</span><Icon name="arrow" size={28} />
              </SiteLink>
            </li>
          ))}
        </ul>
        <div className="mega-view" aria-hidden="true">
          {items.map((item, index) => (
            <Photo key={item.to} src={item.image.src} alt="" focus={item.image.focus} ratio="fill" sizes="40vw" className={shown === index ? 'is-shown' : ''} />
          ))}
        </div>
        <div className="mega-foot">
          {id === 'products' ? <SiteLink to="/gallery" onClick={onLeave} className="go"><span>Photo gallery</span><Icon name="arrow" /></SiteLink> : null}
          <SiteLink to="/factory-tour" onClick={onLeave} className="go"><span>Factory tour</span><Icon name="arrow" /></SiteLink>
          <SiteLink to={links.academy} className="go"><span>GENR8-3D Academy</span><Icon name="out" /></SiteLink>
          <SiteLink to={links.showcase} className="go"><span>Showcase</span><Icon name="out" /></SiteLink>
        </div>
      </div>
    </div>
  )
}

export function SiteHeader(): JSX.Element {
  const { pathname } = useLocation()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const mark = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!mark.current) return
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(mark.current)
    return () => { observer.disconnect(); window.clearTimeout(timer.current) }
  }, [])

  // A short delay both ways, so crossing the bar with the mouse does not flash a panel.
  const hover = (next: Panel | null) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPanel(next), next && !panel ? 120 : 180)
  }
  const closePanel = () => { window.clearTimeout(timer.current); setPanel(null) }

  const isCurrent = (to: string) => pathname === to || pathname.startsWith(`${to}/`)
  const solid = scrolled || panel !== null || menuOpen

  return (
    <>
      <div ref={mark} className="header-mark" aria-hidden="true" />
      <header
        ref={header}
        className={`site-header ${solid ? 'is-solid' : ''} ${!solid && opensLight(pathname) ? 't-ink' : ''}`}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !panel) return
          const toggle = header.current?.querySelector<HTMLElement>(`[aria-controls="mega-${panel}"]`)
          closePanel()
          toggle?.focus()
        }}
        onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closePanel() }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') hover(null) }}
      >
        <div className="wrap site-header-bar">
          <SiteLink to="/" aria-label="GENR8-3D home" onClick={closePanel} className="site-header-logo"><Logo /></SiteLink>
          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <div key={item.to} className="site-nav-item" onPointerEnter={(event) => { if (event.pointerType === 'mouse') hover(item.panel ?? null) }}>
                <SiteLink to={item.to} onClick={closePanel} aria-current={isCurrent(item.to) ? 'page' : undefined} className="site-nav-link">{item.label}</SiteLink>
                {item.panel ? (
                  <button
                    type="button"
                    className={`site-nav-toggle ${panel === item.panel ? 'is-open' : ''}`}
                    aria-label={`${item.label} menu`}
                    aria-expanded={panel === item.panel}
                    aria-controls={`mega-${item.panel}`}
                    onClick={() => { window.clearTimeout(timer.current); setPanel(panel === item.panel ? null : item.panel ?? null) }}
                  >
                    <Icon name="chevron" size={16} />
                  </button>
                ) : null}
              </div>
            ))}
          </nav>
          <div className="site-header-end">
            <SiteLink to="/search" aria-label="Search" className="icon-btn" onClick={closePanel}><Icon name="search" /></SiteLink>
            <span className="site-header-quote"><ButtonLink to="/contact" small onClick={closePanel}>Request a Quote</ButtonLink></span>
            <button type="button" className="icon-btn site-header-menu" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Icon name="menu" size={24} /></button>
          </div>
        </div>
        {panel ? <MegaPanel key={panel} id={panel} onLeave={closePanel} /> : null}
      </header>
      {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} /> : null}
    </>
  )
}
