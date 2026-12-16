import { useEffect, useRef, type JSX } from 'react'

/** A label that rides beside the normal cursor over anything with `data-cursor`. Mouse only. */
export function Cursor(): JSX.Element {
  const label = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = label.current
    if (!element || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0
    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse' || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null
        element.classList.toggle('is-on', Boolean(target))
        if (!target) return
        element.textContent = target.dataset.cursor ?? ''
        element.style.transform = `translate3d(${Math.min(event.clientX + 18, window.innerWidth - 120)}px, ${event.clientY + 18}px, 0)`
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <div ref={label} className="cursor-label" aria-hidden="true" />
}
