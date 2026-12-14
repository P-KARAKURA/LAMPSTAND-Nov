import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

// Inner pages load on demand so the home page stays fast.
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const ArtsPage = lazy(() => import('./pages/ArtsPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const HabloclassPage = lazy(() => import('./pages/HabloclassPage.jsx'))
const SomewherePage = lazy(() => import('./pages/SomewherePage.jsx'))
const TeaTablePage = lazy(() => import('./pages/TeaTablePage.jsx'))
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'))

// Every page exists twice: English at "/…" and French at "/fr/…".
// Paths must match src/data/pillars.js and vercel.json.
function pageRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="habloclass" element={<HabloclassPage />} />
      <Route path="somewhere-in-africa" element={<SomewherePage />} />
      <Route path="creative-arts" element={<ArtsPage />} />
      <Route path="tea-table" element={<TeaTablePage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/fr">{pageRoutes()}</Route>
        <Route path="/">{pageRoutes()}</Route>
      </Route>
    </Routes>
  )
}
