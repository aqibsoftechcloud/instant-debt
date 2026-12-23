import { renderToString } from 'react-dom/server'
import { StrictMode } from 'react'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import { routes } from './routes/routes.jsx'
import { posts } from './content/blog'

/** Static public routes. Published blog articles are appended automatically (placeholders are never prerendered). */
export const staticPaths = ['/', '/credit-card-settlement', '/personal-loan-settlement', '/debt-counselling', '/loan-settlement', '/blogs', '/contact', '/thank-you']
export const blogPaths = () => posts.filter((p) => !p.placeholder).map((p) => `/blogs/${p.slug}`)

/** Renders one URL to an HTML string (head tags React hoists are included at the start of the string). */
export async function render(url) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(url, 'http://localhost')))
  if (context instanceof Response) throw new Error(`Unexpected redirect/response while rendering ${url}`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
