import type { JSX } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productCategories, products } from '../data/products'
import { ButtonLink, Go } from '../components/ui/links'
import { PageHead } from '../components/ui/PageHead'
import { ProductTile } from '../components/ui/ProductTile'
import type { ProductCategoryId } from '../types/content'

/** The product catalogue. Filters live in the address, so a filtered view can be shared. */
export default function GalleryPage(): JSX.Element {
  const [params, setParams] = useSearchParams()
  const line = params.get('line') as ProductCategoryId | null
  const active = productCategories.some((category) => category.id === line) ? line : null
  const shown = active ? productCategories.filter((category) => category.id === active) : productCategories

  const choose = (id: ProductCategoryId | null) => setParams(id ? { line: id } : {}, { replace: true, preventScrollReset: true })

  return (
    <>
      <PageHead
        tone="t-paper"
        lines={['Made in-house,', 'made to order']}
        intro="Clocks, pins, keyrings, signs, plaques, 3D prints, and furniture, built and finished on our own machines. Every piece can carry your name, your crest, or your brand, from a single gift to a whole year group."
        aside={<ButtonLink to="/contact">Request a Quote</ButtonLink>}
      />
      <section className="t-paper catalogue" aria-label="Products">
        <div className="wrap">
          <div className="filters-bar">
            <div className="filters" role="group" aria-label="Filter by product line">
              <button type="button" aria-pressed={!active} onClick={() => choose(null)}>All<sup>{products.length}</sup></button>
              {productCategories.map((category) => (
                <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => choose(category.id)}>
                  {category.label}<sup>{products.filter((product) => product.category === category.id).length}</sup>
                </button>
              ))}
            </div>
          </div>
          <div key={active ?? 'all'} className="catalogue-body">
            {shown.map((category) => {
              const items = products.filter((product) => product.category === category.id)
              return (
                <section key={category.id} id={category.id} className="chapter" aria-labelledby={`${category.id}-title`}>
                  <div className="chapter-head">
                    <h2 id={`${category.id}-title`} className="d-2">{category.label}</h2>
                    <p className="mute">{category.description}</p>
                    <span className="mono num mute">{items.length} {items.length === 1 ? 'design' : 'designs'}</span>
                  </div>
                  {items.length ? (
                    <div className="catalogue-grid">
                      {items.map((product, index) => (
                        <ProductTile key={product.id} product={product} lead={index === 0 && items.length > 2} sizes={index === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw'} />
                      ))}
                    </div>
                  ) : (
                    <p className="empty">Photos for this line are being finalised. <Go to="/contact">Ask about current designs</Go></p>
                  )}
                </section>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
