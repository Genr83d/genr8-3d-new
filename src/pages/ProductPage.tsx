import { useState, type JSX } from 'react'
import { useParams } from 'react-router-dom'
import { quoteLink, whatsappAbout } from '../data/business'
import { getCategory, getProduct, products } from '../data/products'
import { WhatsAppIcon } from '../components/ui/icons'
import { Lightbox } from '../components/ui/Lightbox'
import { ButtonLink, SiteLink } from '../components/ui/links'
import { Photo } from '../components/ui/Photo'
import { ProductTile } from '../components/ui/ProductTile'
import type { Picture } from '../types/content'
import NotFoundPage from './NotFoundPage'

export default function ProductPage(): JSX.Element {
  const { id } = useParams()
  const product = getProduct(id)
  const [shown, setShown] = useState(0)
  const [viewing, setViewing] = useState<number | null>(null)
  if (!product) return <NotFoundPage />

  const category = getCategory(product.category)
  const pictures: Picture[] = product.image ? [{ src: product.image, alt: product.name }, ...(product.moreImages ?? [])] : []
  const siblings = products.filter((item) => item.category === product.category && item.id !== product.id && item.image).slice(0, 4)
  const current = pictures[shown]

  return (
    <>
      <article className="t-white">
        <div className="wrap page-top pdp">
          <div className="pdp-media">
            {current ? (
              <button type="button" className="pdp-main" onClick={() => setViewing(shown)} data-cursor="Zoom" aria-label={`Enlarge photo: ${current.alt}`}>
                <Photo src={current.src} alt={current.alt} ratio={1} priority fit={product.category === 'signs' ? 'contain' : 'cover'} sizes="(min-width: 900px) 52vw, 100vw" style={{ viewTransitionName: 'piece' }} />
              </button>
            ) : (
              <div className="pdp-none t-paper"><p className="mute">This piece is made to order and has not been photographed yet. Ask us for examples.</p></div>
            )}
            {pictures.length > 1 ? (
              <div className="pdp-thumbs" role="group" aria-label="Photos">
                {pictures.map((picture, index) => (
                  <button key={picture.src} type="button" aria-pressed={index === shown} aria-label={`Show photo ${index + 1}`} onClick={() => setShown(index)}>
                    <Photo src={picture.src} alt="" ratio={1} sizes="120px" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="pdp-info">
            <div className="page-crumb mono"><SiteLink to="/products" className="text-link">Products</SiteLink> / <SiteLink to={`/products?line=${product.category}`} className="text-link">{category?.label}</SiteLink></div>
            <h1 className="d-2 enter-cut">{product.name}</h1>
            <p className="lead">{product.description}</p>
            <p className="mono mute">{product.tags.join(' / ')}</p>
            {product.options?.length ? (
              <div>
                <h2 className="pdp-label">Options</h2>
                <ul className="ruled pdp-options">{product.options.map((option) => <li key={option}>{option}</li>)}</ul>
              </div>
            ) : null}
            <p className="mute pdp-note">Price and lead time depend on the design, finish, and quantity. Ask us for current pricing on this piece.</p>
            <div className="pdp-actions">
              <ButtonLink to={quoteLink({ service: 'Custom products', about: product.name })}>Request a Quote</ButtonLink>
              <SiteLink to={whatsappAbout(product.name)} className="btn btn--line"><span>Ask on WhatsApp</span><WhatsAppIcon /></SiteLink>
            </div>
          </div>
        </div>
      </article>
      {siblings.length ? (
        <section className="sec t-paper" aria-labelledby="more-title">
          <div className="wrap">
            <h2 id="more-title" className="d-3 mb-10">More {category?.label.toLowerCase()}</h2>
            <div className="catalogue-grid catalogue-grid--even">
              {siblings.map((item) => <ProductTile key={item.id} product={item} sizes="(min-width: 900px) 25vw, 50vw" />)}
            </div>
          </div>
        </section>
      ) : null}
      {viewing !== null ? <Lightbox images={pictures} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} /> : null}
    </>
  )
}
