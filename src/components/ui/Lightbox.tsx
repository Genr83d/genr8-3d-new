import { useEffect, useRef, useState, type JSX, type MouseEvent, type PointerEvent } from 'react'
import { avifSet } from '../../lib/photo'
import type { Picture } from '../../types/content'
import { Icon } from './icons'

type LightboxProps = { images: Picture[]; index: number; onIndex: (index: number) => void; onClose: () => void }

/** Full-screen photo viewer. Arrow keys and swipes move, a click or tap zooms, Escape closes. */
export function Lightbox({ images, index, onIndex, onClose }: LightboxProps): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const image = images[index]

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  const move = (step: number) => {
    setZoomed(false)
    onIndex((index + step + images.length) % images.length)
  }

  const toggleZoom = (event: MouseEvent<HTMLImageElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height }
    setZoomed(!zoomed)
    requestAnimationFrame(() => {
      const frame = stage.current
      if (frame && !zoomed) frame.scrollTo(frame.scrollWidth * at.x - frame.clientWidth / 2, frame.scrollHeight * at.y - frame.clientHeight / 2)
    })
  }

  const release = (event: PointerEvent) => {
    const from = start.current
    start.current = null
    if (!from || zoomed || images.length < 2 || event.pointerType === 'mouse') return
    const dx = event.clientX - from.x
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(event.clientY - from.y) * 1.5) move(dx < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox t-dark"
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(event) => {
        if (images.length < 2 || zoomed) return
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <span className="mono num">{index + 1} / {images.length}</span>
          <div className="flex">
            <button type="button" className="icon-btn" aria-label={zoomed ? 'Zoom out' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}><Icon name={zoomed ? 'minus' : 'plus'} /></button>
            <button type="button" className="icon-btn" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
        </div>
        <div
          ref={stage}
          className={`lightbox-stage ${zoomed ? 'is-zoomed' : ''}`}
          onPointerDown={(event) => { start.current = { x: event.clientX, y: event.clientY } }}
          onPointerUp={release}
        >
          {failed === image.src ? (
            <div className="photo-missing">
              <p>This photo did not load.</p>
              <button type="button" className="btn btn--small mt-4" onClick={() => setFailed(null)}><span>Try again</span></button>
            </div>
          ) : (
            <picture key={image.src}>
              <source type="image/avif" srcSet={avifSet(image.src)} sizes={zoomed ? '220vw' : '100vw'} />
              <img src={image.src} alt={image.alt} onClick={toggleZoom} onError={() => setFailed(image.src)} draggable={false} />
            </picture>
          )}
        </div>
        <div className="lightbox-bar">
          <p className="text-[0.9375rem]">{image.alt}</p>
          {images.length > 1 ? (
            <div className="flex flex-none">
              <button type="button" className="icon-btn" aria-label="Previous photo" onClick={() => move(-1)}><Icon name="left" /></button>
              <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => move(1)}><Icon name="arrow" /></button>
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  )
}
