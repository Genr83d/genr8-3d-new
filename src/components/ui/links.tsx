import type { JSX, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { prefetch } from '../../lib/prefetch'
import { Icon } from './icons'

type SiteLinkProps = {
  to: string
  children: ReactNode
  className?: string
  onClick?: () => void
  'aria-label'?: string
  'aria-current'?: 'page'
  'data-cursor'?: string
  onFocus?: () => void
  onPointerEnter?: () => void
}

const isExternal = (to: string) => /^(https?:|mailto:|tel:)/.test(to)

/** One link for the whole site: page transitions inside, a new tab outside. */
export function SiteLink({ to, children, onFocus, onPointerEnter, ...rest }: SiteLinkProps): JSX.Element {
  if (isExternal(to)) {
    const newTab = to.startsWith('http')
    return (
      <a href={to} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onFocus={onFocus} onPointerEnter={onPointerEnter} {...rest}>
        {children}
        {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    )
  }
  if (to.startsWith('#')) return <a href={to} {...rest}>{children}</a>
  return (
    <Link
      to={to}
      viewTransition
      onTouchStart={() => prefetch(to)}
      onFocus={() => { prefetch(to); onFocus?.() }}
      onPointerEnter={() => { prefetch(to); onPointerEnter?.() }}
      {...rest}
    >
      {children}
    </Link>
  )
}

type ButtonLinkProps = { to: string; children: ReactNode; variant?: 'solid' | 'line'; small?: boolean; onClick?: () => void }

export function ButtonLink({ to, children, variant = 'solid', small = false, onClick }: ButtonLinkProps): JSX.Element {
  return (
    <SiteLink to={to} onClick={onClick} className={`btn ${variant === 'line' ? 'btn--line' : ''} ${small ? 'btn--small' : ''}`}>
      <span>{children}</span>
      <Icon name={to.startsWith('http') ? 'out' : to.startsWith('#') ? 'down' : 'arrow'} />
    </SiteLink>
  )
}

/** Inline text link with an arrow. */
export function Go({ to, children }: { to: string; children: ReactNode }): JSX.Element {
  return (
    <SiteLink to={to} className="go">
      <span>{children}</span>
      <Icon name={to.startsWith('http') ? 'out' : 'arrow'} />
    </SiteLink>
  )
}
