import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './styles.css'
import { siteRoutes } from './routes'
import { basePath } from './content/site'

// Give direct visits their own scroll position. Keep the same key on reload and Back.
if (!window.history.state?.key) {
  window.history.replaceState({ ...window.history.state, key: String(performance.timeOrigin) }, '')
}

const router = createBrowserRouter(siteRoutes, { basename: basePath })
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    {/* Filter text fields must reflect the URL synchronously while typing. */}
    <RouterProvider router={router} useTransitions={false} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
