import type { JSX } from 'react'
import { business, instagram } from '../data/business'
import { QuoteForm } from '../components/forms/QuoteForm'
import { CopyEmail } from '../components/ui/CopyEmail'
import { Icon, InstagramIcon, WhatsAppIcon } from '../components/ui/icons'
import { Lines } from '../components/ui/Lines'
import { SiteLink } from '../components/ui/links'

export default function ContactPage(): JSX.Element {
  return (
    <section className="t-paper contact" aria-labelledby="contact-title">
      <div className="wrap page-top contact-grid">
        <div className="contact-side">
          <Lines as="h1" id="contact-title" enter lines={['What are', 'we making?']} className="d-1" />
          <p className="lead mt-8">Tell us what you're picturing, how many you need, and when. We'll reply with how we'd make it, what it costs, and when it will be ready.</p>
          <ul className="contact-ways">
            <li><SiteLink to={business.whatsapp} className="contact-way"><WhatsAppIcon size={24} /><span><strong>WhatsApp</strong><span className="mute">Fastest for photos and quick questions</span></span><Icon name="out" /></SiteLink></li>
            <li><a href={business.phoneHref} className="contact-way"><Icon name="arrow" size={24} /><span><strong>{business.phone}</strong><span className="mute">{business.hours}</span></span></a></li>
            <li><SiteLink to={instagram.href} className="contact-way"><InstagramIcon size={24} /><span><strong>{instagram.handle}</strong><span className="mute">See the workshop and recent pieces on Instagram</span></span><Icon name="out" /></SiteLink></li>
          </ul>
          <dl className="facts contact-facts">
            <div><dt>Email</dt><dd><CopyEmail /></dd></div>
            <div><dt>Address</dt><dd>{business.address.map((line) => <span key={line} className="block">{line}</span>)}</dd></div>
            <div><dt>Hours</dt><dd>{business.hours}<br />{business.closed}</dd></div>
            <div><dt>Visit</dt><dd>Call or WhatsApp to arrange a time, or <SiteLink to="/factory-tour" className="text-link">tour it in 360° first</SiteLink>.</dd></div>
          </dl>
        </div>
        <div className="contact-form t-white"><QuoteForm /></div>
      </div>
    </section>
  )
}
