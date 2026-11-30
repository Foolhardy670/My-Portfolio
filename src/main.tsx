import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { ACCENT } from './config.ts'
import './styles/tokens.css'
import './styles/base.css'

document.documentElement.style.setProperty('--rl-accent', ACCENT)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
