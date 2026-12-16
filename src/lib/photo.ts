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
