import manifest from '../data/image-manifest.json'

type Entry = { w: number; h: number; tone: string; avif: number[] }
const entries = manifest as Record<string, Entry>

export function photoInfo(src: string): Entry | undefined {
  return entries[src]
}

export function avifSet(src: string): string | undefined {
  const entry = entries[src]
  return entry?.avif.map((width) => `/avif${src.replace(/\.webp$/, '')}-${width}.avif ${width}w`).join(', ')
}

export function photoRatio(src: string): number {
  const entry = entries[src]
  return entry ? entry.w / entry.h : 1
}

// With object-fit: cover, a wide photo must fill the frame's height before
// its sides are cropped. Request enough pixels for that uncropped width.
export function coverSizes(src: string, frameRatio: number, widthVw: number, desktopVw?: number): string {
  const scale = Math.max(1, photoRatio(src) / frameRatio)
  const width = (vw: number) => `${Math.ceil(vw * scale)}vw`
  return desktopVw === undefined ? width(widthVw) : `(min-width: 900px) ${width(desktopVw)}, ${width(widthVw)}`
}

export function heroSizes(src: string, heightSvh: number): string {
  return `max(100vw, ${Math.ceil(heightSvh * photoRatio(src))}svh)`
}
