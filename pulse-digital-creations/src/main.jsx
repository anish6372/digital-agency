import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/Global.scss'

const rootEl = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are pre-rendered at build time; hydrate them. Fall back to a fresh render in dev.
if (rootEl.hasChildNodes()) hydrateRoot(rootEl, app)
else createRoot(rootEl).render(app)
