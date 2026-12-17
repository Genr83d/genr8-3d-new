import type { JSX } from 'react'
import whatsapp from '../../assets/icons/social/whatsapp.svg'

const paths = {
  arrow: 'M3 10h13M11 5l5 5-5 5',
  out: 'M6 14 14 6M7 6h7v7',
  down: 'M10 3v13M5 11l5 5 5-5',
  chevron: 'm5 8 5 5 5-5',
  left: 'M17 10H4M9 5l-5 5 5 5',
  close: 'm5 5 10 10M15 5 5 15',
  menu: 'M2 7h16M2 13h16',
  search: 'M9 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM13 13l4.5 4.5',
  plus: 'M10 4v12M4 10h12',
  minus: 'M4 10h12',
  pause: 'M7 5v10M13 5v10',
  play: 'M7 4.5v11l8-5.5z',
  check: 'm4 10.5 4 4 8-9',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 20 }: { name: IconName; size?: number }): JSX.Element {
  return (
    <svg className={name === 'arrow' ? 'arrow' : undefined} width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{ flex: 'none' }}>
      <path d={paths[name]} />
    </svg>
  )
}

/** Instagram's camera glyph, drawn in the same stroke as the other icons. */
export function InstagramIcon({ size = 20 }: { size?: number }): JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{ flex: 'none' }}>
      <rect x="2.75" y="2.75" width="14.5" height="14.5" rx="4.25" />
      <circle cx="10" cy="10" r="3.4" />
      <circle cx="14.3" cy="5.7" r="0.4" fill="currentColor" />
    </svg>
  )
}

/** The supplied WhatsApp glyph, coloured by its surroundings. */
export function WhatsAppIcon({ size = 20 }: { size?: number }): JSX.Element {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, flex: 'none', display: 'inline-block', background: 'currentColor', maskImage: `url("${whatsapp}")`, WebkitMaskImage: `url("${whatsapp}")`, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}
    />
  )
}
