import type { JSX, ReactNode } from 'react'
import { Lines } from './Lines'

type PageHeadProps = {
  lines: string[]
  tone?: 't-dark' | 't-paper' | 't-blue' | 't-white'
  intro?: ReactNode
  aside?: ReactNode
  /** Small reference line above the rule, e.g. a breadcrumb back to the parent page. */
  crumb?: ReactNode
}

/** Opening of every inner page: a set heading, a rule, and what the page is for. */
export function PageHead({ lines, tone = 't-dark', intro, aside, crumb }: PageHeadProps): JSX.Element {
  return (
    <header className={`page-head ${tone}`}>
      <div className="wrap page-top">
        {crumb ? <div className="page-crumb mono">{crumb}</div> : null}
        <Lines as="h1" enter lines={lines} className="d-1" />
        {intro || aside ? (
          <div className="page-head-foot">
            {intro ? <div className="lead">{intro}</div> : <span />}
            {aside ? <div className="page-head-aside">{aside}</div> : null}
          </div>
        ) : null}
      </div>
    </header>
  )
}
