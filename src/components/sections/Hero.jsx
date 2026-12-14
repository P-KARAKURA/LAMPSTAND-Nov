import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../../i18n/context.js'
import Button from '../ui/Button.jsx'
import hero1 from '../../assets/images/hero-1.jpg'
import hero2 from '../../assets/images/hero-2.jpg'
import hero3 from '../../assets/images/hero-3.jpg'
import hero4 from '../../assets/images/hero-4.jpg'

const slides = [hero1, hero2, hero3, hero4]
const SLIDE_MS = 5000

export default function Hero() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [cycle, setCycle] = useState(0) // bumps to restart the timer after a manual pick

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [cycle])

  const goTo = useCallback((i) => {
    setIndex(i)
    setCycle((c) => c + 1)
  }, [])

  return (
    <section id="hero" className="relative flex min-h-svh items-center overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slides[index]}
          alt={t.hero.slideAlts[index]}
          className="absolute inset-0 size-full object-cover"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-10">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-7xl">
            {t.hero.titleLead} <span className="block text-gold">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            {t.hero.text}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="#programs">{t.hero.primaryCta}</Button>
            <Button to="#contact" variant="secondary">
              {t.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>

        <div className="mt-14 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t.hero.slideLabel} ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-9 bg-gold' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
