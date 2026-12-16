import type { JSX } from 'react'
import { Navigate, isRouteErrorResponse, useLocation, useRouteError } from 'react-router-dom'
import { Lines } from '../components/ui/Lines'
import { ButtonLink } from '../components/ui/links'

/** Keeps old addresses working, carrying any query string across. */
export function LegacyRedirect({ to }: { to: string }): JSX.Element {
  const { search, hash } = useLocation()
  const [path, query] = to.split('?')
  const params = new URLSearchParams(query)
  new URLSearchParams(search).forEach((value, key) => params.set(key, value))
  const nextSearch = params.toString()
  return <Navigate to={`${path}${nextSearch ? `?${nextSearch}` : ''}${hash}`} replace />
}

/** A page that failed to load, usually a dropped connection between deploys or on mobile data. */
export function RouteError(): JSX.Element {
  const error = useRouteError()
  const offline = typeof navigator !== 'undefined' && !navigator.onLine
  const detail = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : null
  return (
    <section className="t-dark page-top sec">
      <div className="wrap" role="alert">
        <Lines as="h1" enter lines={['That page', 'did not load.']} className="d-1" />
        <p className="lead mute mt-8">
          {offline ? 'You appear to be offline. Reconnect, then try again.' : 'Part of the page failed to download. Trying again usually fixes it.'}
          {detail ? ` (${detail})` : ''}
        </p>
        <div className="btn-row mt-10">
          <button type="button" className="btn" onClick={() => window.location.reload()}><span>Try again</span></button>
          <ButtonLink to="/" variant="line">Back to the home page</ButtonLink>
        </div>
      </div>
    </section>
  )
}
