let load: ((path: string) => void) | undefined

/** main.tsx registers the route loader here, which keeps links free of the route table. */
export function registerPrefetch(loader: (path: string) => void): void {
  load = loader
}

export function prefetch(path: string): void {
  load?.(path)
}
