import { useEffect, type JSX } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom'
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

export function SiteLayout(): JSX.Element {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const target = navigation.location?.pathname
  const opening = navigation.state === 'loading' && target !== undefined && target !== pathname
  const slow = useSettled(opening, 250)
  useHead(pathname)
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
