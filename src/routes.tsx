import { matchRoutes, type RouteObject } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { LegacyRedirect, RouteError } from './pages/RouteError'

/** Each page is its own chunk. The router waits for it before switching, so pages never flash a spinner. */
const page = (load: () => Promise<{ default: React.ComponentType }>): Pick<RouteObject, 'lazy'> => ({
  lazy: async () => ({ Component: (await load()).default }),
})

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, ...page(() => import('./pages/HomePage')) },
          { path: 'services', ...page(() => import('./pages/ServicesPage')) },
          { path: 'services/web-development-hosting', element: <LegacyRedirect to="/digital-solutions" /> },
          { path: 'services/:slug', ...page(() => import('./pages/ServiceDetailPage')) },
          { path: 'products', ...page(() => import('./pages/GalleryPage')) },
          { path: 'products/:id', ...page(() => import('./pages/ProductPage')) },
          { path: 'our-work', ...page(() => import('./pages/WorkPage')) },
          { path: 'our-work/:slug', ...page(() => import('./pages/ProjectPage')) },
          { path: 'gallery', ...page(() => import('./pages/ImageGalleryPage')) },
          { path: 'digital-solutions', ...page(() => import('./pages/DigitalSolutionsPage')) },
          { path: 'about', ...page(() => import('./pages/AboutPage')) },
          { path: 'factory-tour', ...page(() => import('./pages/FactoryTourPage')) },
          { path: 'contact', ...page(() => import('./pages/ContactPage')) },
          { path: 'search', ...page(() => import('./pages/SearchPage')) },
          { path: 'digital', element: <LegacyRedirect to="/digital-solutions" /> },
          { path: 'solutions', element: <LegacyRedirect to="/digital-solutions" /> },
          { path: 'clocks', element: <LegacyRedirect to="/products?line=clocks" /> },
          { path: 'portfolio', element: <LegacyRedirect to="/our-work" /> },
          { path: '*', ...page(() => import('./pages/NotFoundPage')) },
        ],
      },
    ],
  },
]

/** Loads a page's code ahead of a click: on hover, focus, or touch. */
export function preloadRoute(path: string): Promise<unknown> {
  const matches = matchRoutes(routes, path.split(/[?#]/)[0]) ?? []
  return Promise.all(matches.map((match) => (typeof match.route.lazy === 'function' ? match.route.lazy() : null)))
}

/** The router must have the current page's code before it takes over prerendered HTML. */
export async function loadInitialRoute(path: string): Promise<void> {
  const matches = matchRoutes(routes, path) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      Object.assign(route, await route.lazy(), { lazy: undefined })
    }),
  )
}
