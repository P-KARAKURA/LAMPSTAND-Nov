import { useState } from 'react'
import { pillarByKey } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import Reveal from '../ui/Reveal.jsx'
import Lightbox from './Lightbox.jsx'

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

      <Lightbox items={items} open={open} setOpen={setOpen} accent={accent} />
    </>
  )
}
