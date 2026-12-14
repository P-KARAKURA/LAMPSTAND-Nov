import { createContext, useContext } from 'react'
import en from './content/en.js'
import fr from './content/fr.js'

export const LANGUAGES = { en, fr }
export const DEFAULT_LANGUAGE = 'en'

export const LanguageContext = createContext(null)

// English lives at "/", French at "/fr".
export function languageFromPath(pathname) {
  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en'
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
