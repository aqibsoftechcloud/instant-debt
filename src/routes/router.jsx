import { createBrowserRouter } from 'react-router-dom'
import { routes } from './routes.jsx'

/** Client-side router. Call once, after any lazy route modules for the current URL have been loaded (see main.jsx). */
export const createAppRouter = () => createBrowserRouter(routes)
