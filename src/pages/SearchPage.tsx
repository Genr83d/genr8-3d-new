import { useMemo, type JSX } from 'react'
import { Form, useSearchParams } from 'react-router-dom'
import { getCategoryLabel, products } from '../data/products'
import { kindLabel, projects } from '../data/projects'
import { capabilityIndex } from '../data/services'
import { Icon } from '../components/ui/icons'
import { Lines } from '../components/ui/Lines'
import { SiteLink } from '../components/ui/links'
import { Photo } from '../components/ui/Photo'

type Hit = { to: string; title: string; kind: string; text: string; image?: string }

const index: Hit[] = [
  ...capabilityIndex.map((item) => ({ to: item.to, title: item.title, kind: 'Service', text: item.text, image: item.image.src })),
  ...products.map((item) => ({ to: `/products/${item.id}`, title: item.name, kind: getCategoryLabel(item.category), text: `${item.description} ${item.tags.join(' ')}`, image: item.image })),
  ...projects.map((item) => ({ to: `/our-work/${item.slug}`, title: item.title, kind: `Our work: ${kindLabel(item.kind)}`, text: `${item.summary} ${item.description} ${item.process} ${item.material ?? ''}`, image: item.images[0].src })),
  { to: '/factory-tour', title: 'Factory tour', kind: 'Page', text: '360 virtual tour workshop visit machines' },
  { to: '/gallery', title: 'Photo gallery', kind: 'Page', text: 'photos pictures gallery' },
  { to: '/contact', title: 'Request a quote', kind: 'Page', text: 'contact quote price cost whatsapp email phone visit' },
]

const suggestions = ['prefect badges', 'clock', 'sign', 'cedar', 'robotics', 'school']

export default function SearchPage(): JSX.Element {
  const [params] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const hits = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return index
      .map((hit) => {
        const title = hit.title.toLowerCase()
        const body = `${hit.kind} ${hit.text}`.toLowerCase()
        const score = words.reduce((sum, word) => sum + (title.includes(word) ? 3 : body.includes(word) ? 1 : -99), 0)
        return { hit, score }
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.hit)
  }, [query])

  return (
    <section className="t-paper search" aria-labelledby="search-title">
      <div className="wrap page-top">
        <Lines as="h1" id="search-title" enter lines={['Search']} className="d-1" />
        <Form method="get" action="/search" role="search" className="search-form" preventScrollReset>
          <label htmlFor="q" className="sr-only">Search services, products, and work</label>
          <input id="q" name="q" type="search" enterKeyHint="search" defaultValue={query} key={query} className="search-input" placeholder="Badges, clocks, CNC…" autoComplete="off" />
          <button type="submit" className="icon-btn" aria-label="Search"><Icon name="search" size={24} /></button>
        </Form>
        <p className="mono mute search-count" aria-live="polite">
          {query ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'} for “${query}”` : 'Services, products, and finished work'}
        </p>
        {query && !hits.length ? (
          <div className="search-empty">
            <p className="lead">Nothing matched. Try a simpler word, or one of these:</p>
            <ul className="search-suggest">{suggestions.map((word) => <li key={word}><SiteLink to={`/search?q=${encodeURIComponent(word)}`} className="text-link">{word}</SiteLink></li>)}</ul>
            <p className="mt-6">If you can't find it, we can probably still make it. <SiteLink to="/contact" className="text-link">Ask us</SiteLink>.</p>
          </div>
        ) : null}
        {!query ? (
          <ul className="search-suggest">{suggestions.map((word) => <li key={word}><SiteLink to={`/search?q=${encodeURIComponent(word)}`} className="text-link">{word}</SiteLink></li>)}</ul>
        ) : null}
        <ol className="search-results">
          {hits.map((hit) => (
            <li key={hit.to}>
              <SiteLink to={hit.to} className="search-hit">
                {hit.image ? <Photo src={hit.image} alt="" ratio={1} sizes="96px" /> : <span className="search-hit-blank" aria-hidden="true" />}
                <span><span className="mono mute block">{hit.kind}</span><span className="search-hit-title">{hit.title}</span></span>
                <Icon name="arrow" />
              </SiteLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
