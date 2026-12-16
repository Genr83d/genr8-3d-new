import { useEffect, useState, type JSX } from 'react'
import { useLocation } from 'react-router-dom'
import { business } from '../../data/business'
import { Icon, WhatsAppIcon } from '../ui/icons'
import { SiteLink } from '../ui/links'

/** Phones only: the two ways to start a job, always under the thumb once the page has been scrolled. */
export function ActionBar(): JSX.Element | null {
  const { pathname } = useLocation()
  const [shown, setShown] = useState(false)
  const suppressed = pathname === '/contact' || pathname === '/factory-tour'

  useEffect(() => {
    if (suppressed) return
    let footerInView = false
    let frame = 0
    const update = () => {
      frame = 0
      setShown(window.scrollY > window.innerHeight * 0.7 && !footerInView)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new IntersectionObserver(([entry]) => { footerInView = entry.isIntersecting; request() })
    const footer = document.querySelector('.site-footer')
    if (footer) observer.observe(footer)
    window.addEventListener('scroll', request, { passive: true })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
    }
  }, [suppressed, pathname])

  if (suppressed) return null
  return (
    <div className={`action-bar ${shown ? 'is-shown' : ''}`} inert={!shown}>
      <SiteLink to={business.whatsapp} className="action-bar-chat"><WhatsAppIcon /><span>WhatsApp</span></SiteLink>
      <SiteLink to="/contact" className="action-bar-quote"><span>Request a Quote</span><Icon name="arrow" /></SiteLink>
    </div>
  )
}
