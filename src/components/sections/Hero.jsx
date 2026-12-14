import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import { HeroPromo } from '../layout/PromoCard.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'
import { heroSlides as slides, SLIDE_SECONDS } from '../../data/heroSlides.js'

export default function Hero() {
  const { t, to, lang } = useLanguage()
  const [index, setIndex] = useState(0)
  const [cycle, setCycle] = useState(0)
  const reduceMotion = useReducedMotion()

  // Plays the photos one after another; stays still for visitors who ask their device for less motion.
  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_SECONDS * 1000)
    return () => clearInterval(id)
  }, [cycle, reduceMotion])

  // Load the next photo early so the crossfade never shows a blank frame.
  useEffect(() => {
    const next = new Image()
    next.src = slides[(index + 1) % slides.length].image
  }, [index])

  const goTo = useCallback((i) => {
    setIndex(i)
    setCycle((c) => c + 1)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-[860px] flex-col overflow-hidden bg-forest-deep md:min-h-svh"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slides[index].image}
          alt={slides[index][lang]}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: slides[index].position }}
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a160e]/90 via-[#0a160e]/60 to-[#0a160e]/10" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 items-center justify-between gap-12 px-5 pb-12 pt-44 md:px-8 xl:px-12">
        <motion.div className="max-w-3xl" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Eyebrow className="text-gold">{t.hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-[84px]">
            {t.hero.titleLead} <em className="font-normal text-gold">{t.hero.titleAccent}</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">{t.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to={to('/#programs')} className="inline-flex h-14 items-center gap-2.5 rounded-full bg-gold px-7 font-semibold text-ink transition hover:-translate-y-0.5">
              {t.hero.primaryCta} <ArrowRight className="size-[18px]" />
            </Link>
            <Link to={to('/contact')} className="inline-flex h-14 items-center rounded-full border-[1.5px] border-white/70 px-7 font-semibold text-white transition hover:bg-white hover:text-ink">
              {t.hero.secondaryCta}
            </Link>
          </div>
          <div className="mt-10 flex gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${t.hero.slideLabel} ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-gold' : 'w-2 bg-white/55 hover:bg-white'}`}
              />
            ))}
          </div>
        </motion.div>
        <HeroPromo className="hidden w-[340px] shrink-0 xl:block" />
      </div>

      {/* Pillar strip along the bottom of the hero */}
      <div className="relative z-10 grid grid-cols-2 border-t border-white/20 bg-[#0a160e]/60 backdrop-blur-sm lg:grid-cols-4">
        {pillars.map(({ key, path, bg }, i) => (
          <Link
            key={key}
            to={to(path)}
            className={`group px-5 py-5 text-white transition hover:bg-white/5 md:px-8 md:py-6 ${i % 2 === 0 ? 'border-r' : ''} border-white/10 lg:border-r ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
          >
            <span className={`mb-3 block h-1 w-7 rounded-sm ${bg}`} aria-hidden="true" />
            <strong className="font-serif text-lg font-semibold">{t.programs.cards[key].title}</strong>
            <small className="mt-1 block text-[13px] text-white/65">{t.programs.cards[key].tagline}</small>
          </Link>
        ))}
      </div>
    </section>
  )
}
