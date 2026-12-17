import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react'
import { useLocation } from 'react-router-dom'
import { business, instagram, links } from '../../data/business'
import { capabilityIndex } from '../../data/services'
import { Icon, WhatsAppIcon } from '../ui/icons'
import { ButtonLink, SiteLink } from '../ui/links'
import { Logo } from '../ui/Logo'

const main = [
  { to: '/products', label: 'Products' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/digital-solutions', label: 'Digital Solutions' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const more = [
  { to: '/factory-tour', label: 'Factory tour' },
  { to: '/gallery', label: 'Photo gallery' },
  { to: '/search', label: 'Search' },
  { to: links.academy, label: 'GENR8-3D Academy' },
  { to: links.showcase, label: 'Showcase' },
  { to: instagram.href, label: 'Instagram' },
]

/** Full-screen menu. A native dialog gives it focus trapping, Escape, and an inert page behind. */
export function MobileMenu({ onClose }: { onClose: () => void }): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
  const [servicesOpen, setServicesOpen] = useState(pathname.startsWith('/services'))
  const close = () => dialog.current?.close()

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog ref={dialog} className="menu t-dark" aria-label="Menu" onClose={onClose}>
      <div className="menu-top wrap">
        <SiteLink to="/" aria-label="GENR8-3D home" onClick={close}><Logo /></SiteLink>
        <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}><Icon name="close" size={24} /></button>
      </div>
      <nav className="menu-scroll wrap" aria-label="Menu">
        <ul className="menu-main">
          <li style={{ '--i': 0 } as CSSProperties}>
            <div className="menu-row">
              <SiteLink to="/services" onClick={close} aria-current={pathname.startsWith('/services') ? 'page' : undefined} className="menu-link"><span>Services</span></SiteLink>
              <button type="button" className="icon-btn" aria-expanded={servicesOpen} aria-controls="menu-services" aria-label="Show all services" onClick={() => setServicesOpen(!servicesOpen)}><Icon name={servicesOpen ? 'minus' : 'plus'} size={24} /></button>
            </div>
            <ul id="menu-services" className="menu-sub" hidden={!servicesOpen}>
              {capabilityIndex.filter((item) => item.to.startsWith('/services')).map((item) => (
                <li key={item.to}><SiteLink to={item.to} onClick={close} aria-current={pathname === item.to ? 'page' : undefined}>{item.title}</SiteLink></li>
              ))}
            </ul>
          </li>
          {main.map((item, index) => (
            <li key={item.to} style={{ '--i': index + 1 } as CSSProperties}>
              <SiteLink to={item.to} onClick={close} aria-current={pathname.startsWith(item.to) ? 'page' : undefined} className="menu-link"><span>{item.label}</span></SiteLink>
            </li>
          ))}
        </ul>
        <ul className="menu-more">
          {more.map((item) => <li key={item.to}><SiteLink to={item.to} onClick={close}>{item.label}</SiteLink></li>)}
        </ul>
      </nav>
      <div className="menu-foot wrap">
        <ButtonLink to="/contact" onClick={close}>Request a Quote</ButtonLink>
        <SiteLink to={business.whatsapp} className="btn btn--line"><span>WhatsApp</span><WhatsAppIcon /></SiteLink>
      </div>
    </dialog>
  )
}
