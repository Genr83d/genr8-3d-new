import type { JSX } from 'react'
import logo from '../../assets/icons/logos/genr8-logo-wide.svg'

/** The original logo file, used as a mask so it takes the colour of its section. */
export function Logo({ className = '' }: { className?: string }): JSX.Element {
  return (
    <span
      role="img"
      aria-label="GENR8-3D"
      className={`logo ${className}`}
      style={{ maskImage: `url("${logo}")`, WebkitMaskImage: `url("${logo}")` }}
    />
  )
}
