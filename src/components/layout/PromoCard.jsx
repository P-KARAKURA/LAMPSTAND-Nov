import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import { activePromos } from '../../data/promos.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'

const ROTATE_MS = 7000
const DISMISS_KEY = 'lampstand-promo-closed'

// Rotation shared by both promo cards. Ads come from src/data/promos.js.
function useRotation(active) {
  const [items] = useState(() => activePromos())
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (!active || paused || items.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), ROTATE_MS)
    return () => clearInterval(id)
  }, [active, paused, items.length])
  return { items, index, setIndex, setPaused }
}

function Dots({ items, index, setIndex, lang, className }) {
  if (items.length < 2) return null
  return (
    <div className={`flex gap-1.5 ${className}`}>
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
  )
}

// Large ad card in the empty right side of the home hero (wide screens only).
export function HeroPromo({ className = '' }) {
  const { lang, to } = useLanguage()
  const { items, index, setIndex, setPaused } = useRotation(true)
  const promo = items[index]
  if (!promo) return null
  return (
    <motion.aside
      aria-label={promo[lang].title}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`overflow-hidden rounded-[28px] bg-white shadow-2xl ${className}`}
    >
      <AnimatePresence mode="wait">
        <motion.div key={promo.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="relative h-48">
            <img src={promo.image} alt="" className="absolute inset-0 size-full object-cover" />
            <span className={`absolute left-4 top-4 inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${promo.accent}`}>
              {promo[lang].tag}
            </span>
          </div>
          <div className="p-6">
            <h2 className="font-serif text-2xl font-semibold leading-tight text-ink">{promo[lang].title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{promo[lang].text}</p>
            <Link to={to(promo.path)} className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-green px-6 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a]">
              {promo[lang].cta} <ArrowRight className="size-4" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
      <Dots items={items} index={index} setIndex={setIndex} lang={lang} className="px-6 pb-6" />
    </motion.aside>
  )
}

// Small ad card fixed to the bottom right of every page.
// It appears once the visitor scrolls past the top (on the home page, past the hero card),
// steps aside while the footer is on screen, and stays closed once the visitor closes it.
export default function PromoCard() {
  const { lang, to } = useLanguage()
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const { items, index, setIndex, setPaused } = useRotation(visible)
  const closeLabel = pillarsContent[lang].common.close
  const isHome = pathname === '/' || pathname === '/fr' || pathname === '/fr/'

  useEffect(() => {
    if (!items.length || sessionStorage.getItem(DISMISS_KEY)) return
    const footer = document.querySelector('footer')
    const threshold = isHome ? window.innerHeight * 0.8 : 320
    let footerOnScreen = false
    const update = () => setVisible(!sessionStorage.getItem(DISMISS_KEY) && window.scrollY > threshold && !footerOnScreen)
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
  }, [items.length, isHome])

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
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.4 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="fixed bottom-3 left-3 right-3 z-40 overflow-hidden rounded-[20px] bg-white shadow-2xl ring-1 ring-black/5 sm:bottom-6 sm:left-auto sm:right-6 sm:w-[380px]"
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
            <motion.div key={promo.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex">
              <div className="relative w-24 shrink-0 sm:w-32">
                <img src={promo.image} alt="" className="absolute inset-0 size-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 p-3.5 pb-6 pr-11 sm:p-4 sm:pb-7 sm:pr-11">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${promo.accent}`}>{promo[lang].tag}</span>
                <h2 className="mt-1.5 font-serif text-lg font-semibold leading-tight text-ink">{promo[lang].title}</h2>
                <p className="mt-1 hidden text-[13px] leading-snug text-body sm:block">{promo[lang].text}</p>
                <Link to={to(promo.path)} className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:underline sm:mt-2">
                  {promo[lang].cta} <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          <Dots items={items} index={index} setIndex={setIndex} lang={lang} className="absolute bottom-2.5 right-3.5" />
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
