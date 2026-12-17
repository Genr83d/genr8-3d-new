import { useEffect, useLayoutEffect, useRef, type JSX } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigation, useNavigationType } from 'react-router-dom'
import { metaFor, SITE_URL } from '../../data/meta'
import { useSettled } from '../../lib/hooks'
import { Cursor } from '../ui/Cursor'
import { PageSkeleton } from '../ui/Skeleton'
import { ActionBar } from './ActionBar'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/** Keeps the tab title and description in step with the route. First load has them in the HTML. */
function useHead(pathname: string): void {
  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${pathname === '/' ? '/' : pathname}`)
  }, [pathname])
}

/**
 * A new page always opens at its top. ScrollRestoration does this too, but a
 * phone that is still coasting from a flick can carry the old position over,
 * so the reset is repeated on the next frame. Back and forward keep their place.
 */
function useTopOnNewPage(pathname: string, hash: string): void {
  const navigationType = useNavigationType()
  const previous = useRef(pathname)
  useLayoutEffect(() => {
    const changed = previous.current !== pathname
    previous.current = pathname
    if (!changed || navigationType === 'POP' || hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const frame = requestAnimationFrame(() => { if (window.scrollY > 0) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, navigationType])
}

export function SiteLayout(): JSX.Element {
  const { pathname, hash } = useLocation()
  const navigation = useNavigation()
  const target = navigation.location?.pathname
  const opening = navigation.state === 'loading' && target !== undefined && target !== pathname
  const slow = useSettled(opening, 250)
  useHead(pathname)
  useTopOnNewPage(pathname, hash)
  useEffect(() => { if (slow) window.scrollTo(0, 0) }, [slow])

  return (
    <>
      <a href="#main-content" className="skip">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} aria-busy={opening || undefined}>
        {slow && target ? <PageSkeleton pathname={target} /> : <Outlet />}
      </main>
      <SiteFooter />
      <ActionBar />
      <Cursor />
      <ScrollRestoration />
    </>
  )
}
