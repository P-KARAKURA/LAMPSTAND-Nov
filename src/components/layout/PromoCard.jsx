import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import { activePromos } from '../../data/promos.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'

const ROTATE_MS = 7000
const DISMISS_KEY = 'lampstand-promo-closed'

// Ad card fixed to the bottom left of every page. Ads come from src/data/promos.js.
// Visitors can close it; it stays closed until they open the site again.
export default function PromoCard() {
  const { lang, to } = useLanguage()
  const [items] = useState(() => activePromos())
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const closeLabel = pillarsContent[lang].common.close

  // Appears once the visitor scrolls past the top of the page (so it never covers the hero buttons),
  // and steps aside while the footer is on screen.
  useEffect(() => {
    if (!items.length || sessionStorage.getItem(DISMISS_KEY)) return
    const footer = document.querySelector('footer')
    let footerOnScreen = false
    const update = () => setVisible(!sessionStorage.getItem(DISMISS_KEY) && window.scrollY > 320 && !footerOnScreen)
    const observer = new IntersectionObserver(([entry]) => {
      footerOnScreen = entry.isIntersecting
      update()
    })
    if (footer) observer.observe(footer)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [items.length])

  useEffect(() => {
    if (!visible || paused || items.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), ROTATE_MS)
    return () => clearInterval(id)
  }, [visible, paused, items.length])

  function close() {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setVisible(false)
  }

  const promo = items[index]

  return (
    <AnimatePresence>
      {visible && promo && (
        <motion.aside
          aria-label={promo[lang].title}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="fixed bottom-3 left-3 right-3 z-40 overflow-hidden rounded-[20px] bg-white shadow-2xl ring-1 ring-black/5 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[380px]"
        >
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="absolute right-2.5 top-2.5 z-10 grid size-7 place-items-center rounded-full bg-black/10 text-ink transition hover:bg-black/20"
          >
            <X className="size-4" />
          </button>
          <AnimatePresence mode="wait">
            <motion.div
              key={promo.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex"
            >
              <div className="relative w-24 shrink-0 sm:w-32">
                <img src={promo.image} alt="" className="absolute inset-0 size-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 p-3.5 pb-6 pr-11 sm:p-4 sm:pb-7 sm:pr-11">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${promo.accent}`}>{promo[lang].tag}</span>
                <h2 className="mt-1.5 font-serif text-lg font-semibold leading-tight text-ink">{promo[lang].title}</h2>
                <p className="mt-1 hidden text-[13px] leading-snug text-body sm:block">{promo[lang].text}</p>
                <Link
                  to={to(promo.path)}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:underline sm:mt-2"
                >
                  {promo[lang].cta} <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          {items.length > 1 && (
            <div className="absolute bottom-2.5 right-3.5 flex gap-1.5">
              {items.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={p[lang].title}
                  aria-current={i === index ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-green' : 'w-1.5 bg-black/20'}`}
                />
              ))}
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
