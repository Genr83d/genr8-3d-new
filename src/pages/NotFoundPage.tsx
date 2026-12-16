import type { JSX } from 'react'
import { Form } from 'react-router-dom'
import { Icon } from '../components/ui/icons'
import { Lines } from '../components/ui/Lines'
import { ButtonLink } from '../components/ui/links'

export default function NotFoundPage(): JSX.Element {
  return (
    <section className="t-dark nf" aria-labelledby="nf-title">
      <div className="wrap page-top nf-grid">
        <div>
          <p className="mono mute">404</p>
          <Lines as="h1" id="nf-title" enter lines={['This part', 'was never', 'drawn.']} className="d-1" />
          <p className="lead mute mt-8">The page you asked for doesn't exist, or it has moved. Search for it, or start from one of these.</p>
          <Form method="get" action="/search" role="search" className="search-form">
            <label htmlFor="nf-q" className="sr-only">Search the site</label>
            <input id="nf-q" name="q" type="search" enterKeyHint="search" className="search-input" placeholder="Search" />
            <button type="submit" className="icon-btn" aria-label="Search"><Icon name="search" size={24} /></button>
          </Form>
          <div className="btn-row mt-10"><ButtonLink to="/">Home</ButtonLink><ButtonLink to="/services" variant="line">Services</ButtonLink><ButtonLink to="/products" variant="line">Products</ButtonLink></div>
        </div>
        <svg className="nf-drawing" viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.25" data-reveal="draw" aria-hidden="true">
          <path d="M40 40h220v220H40z" pathLength={1} strokeDasharray="0.012 0.012" />
          <path d="M40 260 260 40M40 40l220 220" pathLength={1} opacity="0.35" />
          <circle cx="150" cy="150" r="60" pathLength={1} />
          <path d="M20 40v220M14 40h12M14 260h12M40 280h220M40 274v12M260 274v12" pathLength={1} />
        </svg>
      </div>
    </section>
  )
}
