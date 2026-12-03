import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { Home, ServiceDetail, ProjectDetail, Contact, About, Work, Services, LandingRoute, BlogIndex, BlogPostRoute, NotFound, ToolsHub } from './routes'
import { landingIndex } from './data/landingIndex'
import './index.css'

// Load the current page's code before the first render, so React swaps the
// prerendered HTML straight for the real page (no blank loading state).
function pageFor(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/') return Home
  if (p === '/services') return Services
  if (p.startsWith('/services/')) return ServiceDetail
  if (p.startsWith('/projects/')) return ProjectDetail
  if (p === '/about') return About
  if (p === '/work') return Work
  if (p === '/contact') return Contact
  if (p === '/blog') return BlogIndex
  if (p.startsWith('/blog/')) return BlogPostRoute
  if (landingIndex.some((l) => `/${l.slug}` === p)) return LandingRoute
  if (p === '/tools' || p.startsWith('/tools/') || p === '/book-a-call') return ToolsHub
  return NotFound
}

const render = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StrictMode>,
  )

const target = pageFor(window.location.pathname)
if (target) target.preload().catch(() => {}).finally(render)
else render()
