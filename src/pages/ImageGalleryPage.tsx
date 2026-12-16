import { useState, type JSX } from 'react'
import { useSearchParams } from 'react-router-dom'
import { galleryCategories, galleryImages, type GalleryCategory } from '../data/gallery'
import { Lightbox } from '../components/ui/Lightbox'
import { PageHead } from '../components/ui/PageHead'
import { Photo } from '../components/ui/Photo'

/** Every product photo in one place, at its natural shape. */
export default function ImageGalleryPage(): JSX.Element {
  const [params, setParams] = useSearchParams()
  const [viewing, setViewing] = useState<number | null>(null)
  const filter = params.get('show') as GalleryCategory | null
  const active = galleryCategories.some((category) => category.id === filter) ? filter : null
  const shown = active ? galleryImages.filter((image) => image.category === active) : galleryImages

  return (
    <>
      <PageHead tone="t-paper" lines={['Photo', 'gallery']} intro="Pieces as they left the workshop. Select any photo to see it full size." />
      <section className="t-paper photo-wall" aria-label="Photos">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter photos">
            <button type="button" aria-pressed={!active} onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>All<sup>{galleryImages.length}</sup></button>
            {galleryCategories.map((category) => (
              <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => setParams({ show: category.id }, { replace: true, preventScrollReset: true })}>
                {category.label}<sup>{galleryImages.filter((image) => image.category === category.id).length}</sup>
              </button>
            ))}
          </div>
          <ul key={active ?? 'all'} className="wall">
            {shown.map((image, index) => (
              <li key={image.id}>
                <button type="button" onClick={() => setViewing(index)} data-cursor="Enlarge" aria-label={`Enlarge: ${image.alt}`}>
                  <Photo src={image.src} alt={image.alt} sizes="(min-width: 1200px) 25vw, (min-width: 640px) 33vw, 50vw" className="zooms" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {viewing !== null ? <Lightbox images={shown} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} /> : null}
    </>
  )
}
