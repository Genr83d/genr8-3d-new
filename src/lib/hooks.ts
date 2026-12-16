import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', notify)
      return () => list.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** True only once `active` has lasted `delay` ms, so fast work never flashes a loader. */
export function useSettled(active: boolean, delay: number): boolean {
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(() => setSettled(true), delay)
    return () => {
      window.clearTimeout(timer)
      setSettled(false)
    }
  }, [active, delay])
  return active && settled
}

export function useInView(ref: RefObject<Element | null>, rootMargin = '0px'): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, rootMargin])
  return inView
}

/**
 * Reports how far an element has travelled through the viewport, 0 to 1.
 * `pin`: for a tall section with a sticky child, from pinned to released.
 * `enter`: from its top reaching the bottom of the screen to its top reaching the top.
 * Listens only while the element is near the screen. The page scrolls natively.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: 'pin' | 'enter',
  onProgress: (progress: number, element: HTMLElement) => void,
): void {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    const measure = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const height = window.innerHeight
      const raw = mode === 'pin' ? -rect.top / Math.max(1, rect.height - height) : (height - rect.top) / height
      onProgress(Math.min(1, Math.max(0, raw)), element)
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', request, { passive: true })
        window.addEventListener('resize', request)
      } else {
        window.removeEventListener('scroll', request)
        window.removeEventListener('resize', request)
      }
      request()
    }, { rootMargin: '20% 0px' })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [ref, mode, onProgress])
}
