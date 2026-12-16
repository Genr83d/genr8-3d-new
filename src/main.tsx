import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { registerPrefetch } from './lib/prefetch'
import { startReveals } from './lib/reveal'
import { loadInitialRoute, preloadRoute, routes } from './routes'
import './index.css'

declare global {
  interface Window { __g3dStarted?: boolean }
}

async function start() {
  const container = document.getElementById('root')!
  // index.html only keeps prerendered markup when it belongs to this address.
  const prerendered = container.dataset.path !== undefined && container.firstElementChild !== null
  await loadInitialRoute(window.location.pathname)
  registerPrefetch((path) => { void preloadRoute(path) })
  const app = (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes)} />
    </StrictMode>
  )
  if (prerendered) hydrateRoot(container, app)
  else createRoot(container).render(app)
  startReveals()
  window.__g3dStarted = true
}

void start()
