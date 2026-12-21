import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App'
import { pageFor } from './content/site'
const page = pageFor(location.pathname)
document.title = page.title + ' | Olrich Academy'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
