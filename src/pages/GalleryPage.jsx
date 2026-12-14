import { useMemo, useState } from 'react'
import { Expand } from 'lucide-react'
import CtaBand from '../components/page/CtaBand.jsx'
import Lightbox from '../components/page/Lightbox.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { isUpcoming, santaCamp } from '../data/events.js'
import { categories, galleryPieces } from '../data/gallery.js'
import { useLanguage } from '../i18n/context.js'
import heroImage from '../assets/gallery/paintings/surviving-the-barren-land.jpg'
import shareImage from '../assets/gallery/paintings/artists-at-work.jpg'

// The filter bar sticks under the header (which is taller while the Santa Camp banner shows).
// Pictures and captions come from src/data/gallery.js (see the instructions there).
export default function GalleryPage() {
  const { t, lang } = useLanguage()
  const g = t.galleryPage
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)

  const pieces = useMemo(
    () =>
      galleryPieces.map((p) => {
        const cat = categories.find((c) => c.folder === p.folder)
        const words = p.caption?.[lang] || {}
        return {
          ...p,
          category: cat[lang],
          dot: cat.color,
          accent: cat.text,
          title: words.title || '',
          text: words.text || '',
          meta: [p.caption?.artist, p.caption?.year].filter(Boolean).join(' · '),
        }
      }),
    [lang],
  )
  const shown = filter === 'all' ? pieces : pieces.filter((p) => p.folder === filter)
  const count = (folder) => pieces.filter((p) => p.folder === folder).length
  const tabs = [{ folder: 'all', label: g.all, n: pieces.length }, ...categories.map((c) => ({ folder: c.folder, label: c[lang], dot: c.color, n: count(c.folder) }))]

  return (
    <>
      <PageHero
        image={heroImage}
        label={g.label}
        title={g.title}
        subtitle={g.text}
        facts={categories.map((c) => ({ label: c[lang], value: `${count(c.folder)} ${g.pieces}` }))}
      />

      <section id="collection" className="bg-white px-5 py-16 md:px-8 md:py-20 xl:px-12">
        <div className="mx-auto max-w-[1680px]">
          <div role="group" aria-label={g.filterLabel} className={`sticky z-20 ${isUpcoming(santaCamp) ? 'top-[114px]' : 'top-[74px]'} -mx-2 mb-10 flex flex-wrap gap-2.5 bg-white/90 px-2 py-3 backdrop-blur`}>
            {tabs.map((tab) => {
              const on = filter === tab.folder
              return (
                <button
                  key={tab.folder}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(tab.folder)}
                  className={`flex h-11 items-center gap-2 rounded-full border px-5 text-[15px] font-medium transition ${
                    on ? 'border-forest bg-forest text-white' : 'border-[#d6ccb8] bg-white text-ink hover:border-forest'
                  }`}
                >
                  {tab.dot && <span className={`size-2.5 rounded-full ${tab.dot}`} aria-hidden="true" />}
                  {tab.label}
                  <span className={`text-sm ${on ? 'text-white/60' : 'text-body/70'}`}>{tab.n}</span>
                </button>
              )
            })}
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4">
            {shown.map((piece, i) => (
              <Reveal key={piece.key} delay={(i % 4) * 0.05} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={piece.title || piece.category}
                  className="group relative block w-full overflow-hidden rounded-[20px] bg-cream text-left"
                >
                  <img src={piece.image} alt={piece.title || piece.category} loading="lazy" className="w-full transition duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className={`text-xs font-bold uppercase tracking-[0.14em] ${piece.accent}`}>{piece.category}</span>
                    {piece.title && <p className="mt-1 font-serif text-xl font-semibold">{piece.title}</p>}
                    {piece.meta && <p className="text-sm text-white/70">{piece.meta}</p>}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={shown} open={open} setOpen={setOpen} />
      <CtaBand image={shareImage} label={g.shareLabel} title={g.shareTitle} text={g.shareText} cta={g.shareCta} />
    </>
  )
}
