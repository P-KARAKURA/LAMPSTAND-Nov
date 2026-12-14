import { useLanguage } from './context.js'

// Picks the current language from a page content module shaped { en, fr }.
export function usePageContent(content) {
  const { lang } = useLanguage()
  return content[lang]
}
