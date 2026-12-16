import type { Picture } from '../types/content'

export type HeroSlide = Picture & {
  process: string
  detail: string
  /** Optional workshop footage. The photo stays as its poster and fallback. */
  video?: { mp4?: string; webm?: string }
}

/** Opening sequence. Add footage by giving a slide a `video`; keep clips short, muted, and under ~2 MB. */
export const heroSlides: HeroSlide[] = [
  {
    src: '/services/laser-engraving/laser-cut-acrylic-sheet.webp',
    alt: 'Laser cutter head above an acrylic sheet with rows of circular cutouts',
    process: 'Laser cutting',
    detail: 'Acrylic sheet on the honeycomb bed',
    focus: '46% 55%',
  },
  {
    src: '/services/3d-printing/fdm-printer-in-action.webp',
    alt: '3D printer building a part on tree supports',
    process: '3D printing',
    detail: 'A part on tree supports, mid-print',
    focus: '56% 45%',
  },
  {
    src: '/services/laser-engraving/personalised-engraved-wooden-boards.webp',
    alt: 'Wooden boards engraved with family names and Jamaica artwork',
    process: 'Laser engraving',
    detail: 'Family names in solid wood',
    focus: '50% 55%',
  },
]

/** Figures already published on genr83d.com. Confirm before changing them. */
export const figures = [
  { value: '540+', label: 'Projects delivered' },
  { value: '72 hrs', label: 'Average prototype turnaround' },
]
