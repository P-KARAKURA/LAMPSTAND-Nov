import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import { pillars } from './data/pillars.js'
import ComingSoon from './pages/ComingSoon.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

// Every page exists twice: English at "/…" and French at "/fr/…".
function pageRoutes(prefix) {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<ComingSoon />} />
      {pillars.map(({ key, path }) => (
        <Route key={key} path={path.slice(1)} element={<ComingSoon pillarKey={key} />} />
      ))}
      <Route path="*" element={<NotFound />} key={`${prefix}-404`} />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/fr">{pageRoutes('fr')}</Route>
        <Route path="/">{pageRoutes('en')}</Route>
      </Route>
    </Routes>
  )
}
