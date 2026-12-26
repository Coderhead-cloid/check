import React, { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import RegionModal from './components/RegionModal'
import Home from './pages/Home'
import Services from './pages/Services'
import Templates from './pages/Templates'
import Contact from './pages/Contact'
import About from './pages/About'
import Terms from './pages/Terms'
import Refund from './pages/Refund'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import ServerError from './pages/ServerError'
import { ScrollTrigger } from './lib/gsap'

const AdminApp = lazy(() => import('./admin-portal/AdminApp'))
const ADMIN_BASE_PATH = (import.meta.env.VITE_ADMIN_PATH || '/gs-admin-portal').replace(/\/+$/, '') || '/gs-admin-portal'

function ScrollManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
    return () => clearTimeout(t)
  }, [pathname])

  return null
}

export default function App() {
  const { pathname } = useLocation()
  if (pathname === ADMIN_BASE_PATH || pathname.startsWith(`${ADMIN_BASE_PATH}/`)) {
    return (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <ScrollManager />
      <Navbar />
      <RegionModal />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/500" element={<ServerError />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
