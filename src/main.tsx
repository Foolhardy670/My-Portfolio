import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { ACCENT } from './config.ts'
import './styles/tokens.css'
import './styles/base.css'

document.documentElement.style.setProperty('--rl-accent', ACCENT)

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
const prerenderedPath = root.dataset.prerenderedPath?.replace(/\/+$/, '') || ''

if (root.hasChildNodes() && prerenderedPath === currentPath) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
