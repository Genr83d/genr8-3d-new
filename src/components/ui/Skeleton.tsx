import type { JSX } from 'react'
import { opensLight } from '../../lib/tone'

function Bar({ className }: { className: string }): JSX.Element {
  return <div className={`sk ${className}`} />
}

function Heading(): JSX.Element {
  return (
    <div className="grid gap-3">
      <Bar className="h-[clamp(3rem,8vw,8rem)] w-[min(80%,40rem)]" />
      <Bar className="h-[clamp(3rem,8vw,8rem)] w-[min(55%,28rem)]" />
    </div>
  )
}

/** Mirrors the layout of the page being opened, so nothing moves when it arrives. */
export function PageSkeleton({ pathname }: { pathname: string }): JSX.Element {
  const tone = opensLight(pathname) ? 't-paper' : 't-dark'
  const section = pathname.split('/')[1]
  const isDetail = pathname.split('/').length > 2
  return (
    <div className={`sk-page ${tone}`} role="status" aria-busy="true">
      <span className="sr-only">Loading page</span>
      <div className="wrap" aria-hidden="true">
        {section === 'products' && isDetail ? (
          <div className="pdp">
            <Bar className="aspect-square w-full" />
            <div className="grid content-start gap-5"><Bar className="h-16 w-4/5" /><Bar className="h-5 w-full" /><Bar className="h-5 w-11/12" /><Bar className="h-5 w-2/3" /><Bar className="mt-6 h-14 w-56" /></div>
          </div>
        ) : section === 'contact' ? (
          <div className="contact-grid page-top">
            <Heading />
            <div className="form">{[0, 1, 2, 3].map((item) => <div key={item}><Bar className="h-5 w-24" /><Bar className="mt-2 h-[3.25rem] w-full" /></div>)}<Bar className="span-2 h-36 w-full" /></div>
          </div>
        ) : (
          <div className="page-top">
            <Heading />
            {isDetail ? <Bar className="mt-14 aspect-[16/9] w-full" /> : (
              <div className="catalogue-grid mt-16">{[0, 1, 2, 3, 4].map((item) => <div key={item}><Bar className="aspect-square w-full" /><Bar className="mt-3 h-5 w-2/3" /></div>)}</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
