import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App about={document.body.dataset.page === 'about'} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
