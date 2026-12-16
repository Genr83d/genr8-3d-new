import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router-dom'
import { routes } from './routes'

export { metaFor } from './data/meta'
export { getService, services } from './data/services'
export { products } from './data/products'
export { projects } from './data/projects'

/** Renders one address to HTML at build time. */
export async function render(path: string): Promise<{ html: string; status: number }> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`https://www.genr83d.com${path}`))
  if (context instanceof Response) return { html: '', status: context.status }
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  return { html, status: context.statusCode }
}
