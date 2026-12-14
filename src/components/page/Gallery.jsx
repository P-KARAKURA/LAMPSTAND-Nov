import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { pillarByKey } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import Reveal from '../ui/Reveal.jsx'

// Photo grid with captions. Clicking a photo opens it full screen (arrows and Esc work).
// items: [{ image, category, title, text }]; pillar: key for the label colour.
// First photo is large; photos after the fifth are wide, so 5 or 7 photos fill the grid.
function spanFor(i) {
  if (i === 0) return 'col-span-2 row-span-2'
  if (i > 4) return 'md:col-span-2'
  return ''
}

export default function Gallery({ items, pillar }) {
  const accent = pillar ? pillarByKey[pillar].textLight : 'text-gold'
  const { lang } = useLanguage()
  const common = pillarsContent[lang].common
  const [open, setOpen] = useState(null)

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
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
  }, [open, step])

  const current = open === null ? null : items[open]

  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4 md:gap-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={(i % 4) * 0.06} className={spanFor(i)}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${common.viewPhoto}: ${item.title}`}
              className="group relative block size-full overflow-hidden rounded-[20px] text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90 transition group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                <span className={`text-xs font-bold uppercase tracking-[0.14em] ${accent}`}>{item.category}</span>
                <h3 className={`mt-1.5 font-semibold ${i === 0 ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`}>{item.title}</h3>
                {i === 0 && <p className="mt-2 hidden max-w-md text-sm leading-relaxed text-white/80 md:block">{item.text}</p>}
              </div>
            </button>
          </Reveal>
        ))}
      </div>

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
            aria-label={current.title}
          >
            <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={current.image} alt={current.title} className="max-h-[78svh] w-auto rounded-2xl object-contain" />
              <figcaption className="mt-4 text-white">
                <span className={`text-xs font-bold uppercase tracking-[0.14em] ${accent}`}>{current.category}</span>
                <p className="mt-1 font-serif text-2xl">{current.title}</p>
                <p className="mt-1 text-white/75">{current.text}</p>
              </figcaption>
            </figure>
            <button type="button" aria-label={common.close} onClick={() => setOpen(null)} className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
              <X className="size-6" />
            </button>
            <button type="button" aria-label={common.previous} onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
              <ChevronLeft className="size-7" />
            </button>
            <button type="button" aria-label={common.next} onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
              <ChevronRight className="size-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
