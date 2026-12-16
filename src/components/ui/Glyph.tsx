import type { CSSProperties, JSX } from 'react'
import type { ServiceSlug } from '../../types/content'

const i = (n: number) => ({ '--i': n } as CSSProperties)

/** Each service draws its own toolpath when it scrolls into view. */
export function Glyph({ slug }: { slug: ServiceSlug }): JSX.Element {
  const common = { viewBox: '0 0 240 240', fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, 'data-reveal': 'draw', 'aria-hidden': true, className: 'glyph' } as const
  if (slug === 'cnc-routing') {
    return (
      <svg {...common}>
        {[0, 14, 28, 42].map((inset, n) => (
          <rect key={inset} x={30 + inset} y={30 + inset} width={180 - inset * 2} height={180 - inset * 2} rx={Math.max(4, 22 - inset / 2)} pathLength={1} style={i(n)} />
        ))}
        <path d="M30 30 L12 12 M210 210 L228 228" pathLength={1} style={i(4)} />
        <circle cx="120" cy="120" r="6" pathLength={1} style={i(5)} />
      </svg>
    )
  }
  if (slug === 'laser-engraving') {
    return (
      <svg {...common}>
        <circle cx="120" cy="120" r="92" pathLength={1} />
        {Array.from({ length: 11 }, (_, n) => {
          const y = 44 + n * 15.2
          const half = Math.sqrt(Math.max(0, 92 ** 2 - (y - 120) ** 2))
          return <path key={y} d={`M${120 - half} ${y}H${120 + half}`} pathLength={1} style={i(n * 0.4)} />
        })}
      </svg>
    )
  }
  if (slug === '3d-printing') {
    return (
      <svg {...common}>
        {Array.from({ length: 14 }, (_, n) => {
          const y = 206 - n * 12
          const w = 46 + Math.sin(n / 3.2) * 34
          return <path key={y} d={`M${120 - w} ${y}H${120 + w}`} pathLength={1} style={i(n * 0.35)} />
        })}
        <path d="M120 20V36M108 36h24l-12 14z" pathLength={1} style={i(5)} />
      </svg>
    )
  }
  if (slug === '3d-modeling') {
    return (
      <svg {...common}>
        <path d="M120 30 200 76v92l-80 46-80-46V76z" pathLength={1} />
        <path d="M40 76l80 46 80-46M120 122v92" pathLength={1} style={i(1)} />
        <path d="M80 53l80 46v92M160 53 80 99v92" pathLength={1} style={i(2)} strokeDasharray="0.02 0.02" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M44 34h152v176H44z" pathLength={1} />
      {[0, 1, 2, 3].map((row) => <path key={row} d={`M56 ${46 + row * 40}h128v32H56z`} pathLength={1} style={i(row + 1)} />)}
      <circle cx="60" cy="222" r="8" pathLength={1} style={i(5)} />
      <circle cx="180" cy="222" r="8" pathLength={1} style={i(5)} />
    </svg>
  )
}
