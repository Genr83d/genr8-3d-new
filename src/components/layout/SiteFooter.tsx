import type { JSX } from 'react'
import { useLocation } from 'react-router-dom'
import { business, emailHref, instagram, links, socials } from '../../data/business'
import { capabilityIndex } from '../../data/services'
import { CopyEmail } from '../ui/CopyEmail'
import { InstagramIcon, WhatsAppIcon } from '../ui/icons'
import { ButtonLink, SiteLink } from '../ui/links'
import { Lines } from '../ui/Lines'
import { Logo } from '../ui/Logo'

const explore = [
  { to: '/products', label: 'Products' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/gallery', label: 'Photo gallery' },
  { to: '/factory-tour', label: 'Factory tour' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: links.academy, label: 'GENR8-3D Academy' },
  { to: links.showcase, label: 'Showcase' },
  { to: links.solutions, label: 'Digital Solutions site' },
]

export function SiteFooter(): JSX.Element {
  const { pathname } = useLocation()
  return (
    <footer className="site-footer t-dark">
      {pathname === '/contact' ? null : (
        <section className="closing wrap" aria-labelledby="closing-title">
          <Lines id="closing-title" lines={['What are', 'we making?']} className="closing-title" />
          <div className="closing-side">
            <p className="lead">Send a sketch, a photo, or a finished file. We'll tell you how we'd make it, what it costs, and when it will be in your hands.</p>
            <div className="closing-actions">
              <ButtonLink to="/contact">Request a Quote</ButtonLink>
              <SiteLink to={business.whatsapp} className="btn btn--line"><span>WhatsApp us</span><WhatsAppIcon /></SiteLink>
              <ButtonLink to={emailHref} variant="line">Email us</ButtonLink>
              <ButtonLink to="/contact?about=A%20visit%20to%20the%20workshop" variant="line">Arrange a Visit</ButtonLink>
            </div>
          </div>
        </section>
      )}
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo className="logo--large" />
          <p className="mute">Engineering, fabrication, and software. Montego Bay, Jamaica.</p>
          <SiteLink to={instagram.href} className="footer-ig">
            <InstagramIcon size={28} />
            <span><strong>{instagram.handle}</strong><span className="mute">Follow the workshop on Instagram</span></span>
          </SiteLink>
        </div>
        <nav aria-label="Services" className="footer-col">
          <h2>Services</h2>
          <ul>{capabilityIndex.map((item) => <li key={item.to}><SiteLink to={item.to}>{item.title}</SiteLink></li>)}</ul>
        </nav>
        <nav aria-label="More pages" className="footer-col">
          <h2>Explore</h2>
          <ul>{explore.map((item) => <li key={item.to}><SiteLink to={item.to}>{item.label}</SiteLink></li>)}</ul>
        </nav>
        <div className="footer-col">
          <h2>Address</h2>
          <address>{business.address.map((line) => <span key={line}>{line}</span>)}</address>
          <p>{business.hours}<br />{business.closed}</p>
          <p><a href={business.phoneHref}>{business.phone}</a><br /><CopyEmail /></p>
        </div>
      </div>
      <div className="wrap footer-end">
        <p className="mute">&copy; {new Date().getFullYear()} GENR8-3D. All rights reserved.</p>
        <ul>{socials.map((item) => <li key={item.label}><SiteLink to={item.href}>{item.label}</SiteLink></li>)}</ul>
      </div>
    </footer>
  )
}
