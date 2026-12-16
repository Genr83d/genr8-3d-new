import { useState, type CSSProperties, type JSX } from 'react'
import { avifSet, photoInfo } from '../../lib/photo'

type PhotoProps = {
  src: string
  alt: string
  /** The `sizes` attribute: how wide the photo is drawn at each breakpoint. */
  sizes?: string
  /** Frame shape as width / height. Defaults to the photo's own shape. "fill" takes the parent's size. */
  ratio?: number | 'fill'
  focus?: string
  fit?: 'cover' | 'contain'
  /** Set for the one photo that leads the page. */
  priority?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * Holds the exact frame before the file arrives, shows the skeleton only if the
 * wait is noticeable, retries a failed download once, then says what is missing.
 */
export function Photo(props: PhotoProps): JSX.Element {
  return <PhotoFrame key={props.src} {...props} />
}

function PhotoFrame({ src, alt, sizes = '100vw', ratio, focus, fit = 'cover', priority = false, className = '', style }: PhotoProps): JSX.Element {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const info = photoInfo(src)
  const frame = ratio === 'fill' ? undefined : (ratio ?? (info ? info.w / info.h : 1))

  const fail = () => {
    if (attempt === 0) window.setTimeout(() => setAttempt(1), 1200)
    else setState('error')
  }

  return (
    <span
      className={`photo ${fit === 'contain' ? 'photo--contain' : ''} ${className}`}
      data-state={state}
      style={{ aspectRatio: frame, ...(focus ? { '--focus-at': focus } : {}), ...style } as CSSProperties}
    >
      {state === 'error' ? (
        <span className="photo-missing" role="img" aria-label={alt}>
          <span aria-hidden="true">This photo did not load.</span>
        </span>
      ) : (
        <picture key={attempt}>
          {info && attempt === 0 ? <source type="image/avif" srcSet={avifSet(src)} sizes={sizes} /> : null}
          <img
            src={src}
            alt={alt}
            width={info?.w}
            height={info?.h}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding={priority ? 'sync' : 'async'}
            ref={(node) => {
              // A prerendered or cached photo can finish, or fail, before React attaches its listeners.
              if (!node?.complete || state !== 'loading') return
              if (node.naturalWidth > 0) setState('loaded')
              else if (node.currentSrc) fail()
            }}
            onLoad={() => setState('loaded')}
            onError={fail}
          />
        </picture>
      )}
    </span>
  )
}
