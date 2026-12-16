import type { JSX } from 'react'
import { useViewTransitionState } from 'react-router-dom'
import type { Product } from '../../types/content'
import { SiteLink } from './links'
import { Photo } from './Photo'

/** Catalogue entry. The photo carries itself into the product page. */
export function ProductTile({ product, sizes, lead = false }: { product: Product; sizes: string; lead?: boolean }): JSX.Element {
  const to = `/products/${product.id}`
  const travelling = useViewTransitionState(to)
  if (!product.image) {
    return (
      <SiteLink to={to} className="ptile ptile--text">
        <span className="ptile-name">{product.name}</span>
        <span className="mute">{product.description}</span>
        <span className="mono mute">Made to order. Photo to follow.</span>
      </SiteLink>
    )
  }
  return (
    <SiteLink to={to} className={`ptile ${lead ? 'ptile--lead' : ''}`} data-cursor="View">
      <Photo
        src={product.image}
        alt={product.name}
        ratio={1}
        fit={product.category === 'signs' ? 'contain' : 'cover'}
        sizes={sizes}
        className="zooms"
        style={travelling ? { viewTransitionName: 'piece' } : undefined}
      />
      <span className="ptile-name">{product.name}</span>
      <span className="mono mute">{product.tags.join(' / ')}</span>
    </SiteLink>
  )
}
