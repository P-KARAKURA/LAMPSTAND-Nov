import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import PromoCard from './PromoCard.jsx'

// Scrolls to "#section" after route changes (e.g. footer link from another page),
// and to the top on plain page changes.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    // Pages load lazily, so the target may appear a moment later: retry briefly.
    let tries = 0
    const id = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el || ++tries > 20) {
        clearInterval(id)
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
    return () => clearInterval(id)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-svh bg-forest" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <PromoCard />
    </>
  )
}
