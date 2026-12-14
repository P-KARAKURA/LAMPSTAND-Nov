import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { animate, useInView } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Eyebrow from '../ui/Eyebrow.jsx'
import Reveal from '../ui/Reveal.jsx'

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v)) })
    return () => controls.stop()
  }, [inView, value])

  return (
    <strong ref={ref} className="block font-serif text-5xl font-semibold leading-none text-gold md:text-[60px]">
      {display}
    </strong>
  )
}

export default function Impact() {
  const { t, to } = useLanguage()
  const im = t.impact

  return (
    <section id="impact" className="bg-forest px-5 py-16 text-white md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1680px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <Eyebrow className="text-gold">{im.label}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.12] md:text-5xl">{im.title}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-white/75">{im.text}</p>
          <Link to={to('/#stories')} className="mt-9 inline-flex h-14 items-center gap-2.5 rounded-full bg-gold px-7 font-semibold text-ink transition hover:-translate-y-0.5">
            {im.cta} <ArrowRight className="size-[18px]" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-px overflow-hidden rounded-3xl bg-white/12 sm:grid-cols-2">
          {im.stats.map((stat) => (
            <div key={stat.title} className="bg-forest-2 p-8 md:p-9">
              <Counter value={stat.value} />
              <span className="mt-3.5 block text-[17px] font-semibold">{stat.title}</span>
              <small className="mt-1.5 block text-sm leading-normal text-white/60">{stat.text}</small>
            </div>
          ))}
          <div className="flex flex-col justify-center bg-forest-2 p-8 md:p-9">
            <strong className="block font-serif text-5xl font-semibold leading-none text-gold md:text-[60px]">{t.about.badgeYear}</strong>
            <span className="mt-3.5 block text-[17px] font-semibold">HABLOCLASS</span>
            <small className="mt-1.5 block text-sm leading-normal text-white/60">{t.about.badgeText}</small>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
