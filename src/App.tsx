import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.tsx'
import SlateCaseStudy from './pages/SlateCaseStudy.tsx'
import System from './pages/System.tsx'

/**
 * A client-side route change keeps the old scroll position, so jump to the
 * top of the new page (or to its #anchor). `instant` overrides the smooth
 * scrolling set on <html>, which is meant for in-page anchors only.
 */
function ScrollOnNavigate() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const id = hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="rl">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollOnNavigate />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/slate" element={<SlateCaseStudy />} />
        <Route path="/system" element={<System />} />
        {/* Old URLs from the previous site (/projects, /about, /contact) land on the homepage. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
