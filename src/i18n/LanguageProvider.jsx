import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router'
import { DEFAULT_LANGUAGE, LANGUAGES, LanguageContext, languageFromPath } from './context.js'

// The URL is the single source of truth for the language, so French pages
// can be shared and indexed on their own.
export function LanguageProvider({ children }) {
  const { pathname } = useLocation()
  const lang = languageFromPath(pathname)

  const value = useMemo(() => {
    const t = LANGUAGES[lang]
    // Build a link for the current language: to('/habloclass') -> '/fr/habloclass'
    const to = (path = '/') => {
      if (lang === DEFAULT_LANGUAGE) return path
      if (path === '/') return '/fr'
      if (path.startsWith('/#')) return `/fr${path.slice(1)}`
      return `/fr${path}`
    }
    const otherLang = lang === 'en' ? 'fr' : 'en'
    const base = lang === 'fr' ? pathname.slice(3) || '/' : pathname
    const switchPath = otherLang === 'fr' ? (base === '/' ? '/fr' : `/fr${base}`) : base
    return { lang, t, to, otherLang, switchPath }
  }, [lang, pathname])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = value.t.meta.title
  }, [lang, value.t])

  return <LanguageContext value={value}>{children}</LanguageContext>
}
