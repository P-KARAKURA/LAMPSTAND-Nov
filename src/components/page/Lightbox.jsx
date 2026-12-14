import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'

// Full-screen photo viewer. Arrow keys move between photos, Esc closes.
// items: [{ image, category, title, text, meta }]; open: index or null.
export default function Lightbox({ items, open, setOpen, accent = 'text-gold' }) {
  const { lang } = useLanguage()
  const common = pillarsContent[lang].common
  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length, setOpen],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, step, setOpen])

  const current = open === null ? null : items[open]

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title || current.category}
        >
          <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.image} alt={current.title || current.category} className="max-h-[78svh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-4 text-white">
              <span className={`text-xs font-bold uppercase tracking-[0.14em] ${current.accent || accent}`}>{current.category}</span>
              {current.title && <p className="mt-1 font-serif text-2xl">{current.title}</p>}
              {current.meta && <p className="mt-1 text-sm text-white/60">{current.meta}</p>}
              {current.text && <p className="mt-1 text-white/75">{current.text}</p>}
            </figcaption>
          </figure>
          <button type="button" aria-label={common.close} onClick={() => setOpen(null)} className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
            <X className="size-6" />
          </button>
          {items.length > 1 && (
            <>
              <button type="button" aria-label={common.previous} onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
                <ChevronLeft className="size-7" />
              </button>
              <button type="button" aria-label={common.next} onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
                <ChevronRight className="size-7" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
