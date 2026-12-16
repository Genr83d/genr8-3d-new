import type { CSSProperties, JSX } from 'react'

type LinesProps = {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  id?: string
  /** `enter` plays at once (page headings); otherwise it waits to be scrolled to. */
  enter?: boolean
}

/** A heading broken by hand, revealed line by line from behind its own baseline. */
export function Lines({ lines, as: Tag = 'h2', className = 'd-2', id, enter = false }: LinesProps): JSX.Element {
  return (
    <Tag id={id} className={`${className} ${enter ? 'enter' : ''}`} {...(enter ? {} : { 'data-reveal': 'lines' })}>
      {lines.map((line, index) => (
        <span key={line} className="ln">
          <span style={{ '--i': index } as CSSProperties}>{line}{index < lines.length - 1 ? ' ' : ''}</span>
        </span>
      ))}
    </Tag>
  )
}
