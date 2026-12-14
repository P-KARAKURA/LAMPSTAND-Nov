import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { BookOpen, Compass, ChartLine, Network } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

const icons = [BookOpen, Network, Compass]

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const start = 0
  const [display, setDisplay] = useState(start)

  useEffect(() => {
    if (!inView) return
    const controls = animate(start, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, start, value])

  return (
    <div ref={ref} className="font-serif text-5xl font-bold text-gold">
      {display}
    </div>
  )
}

export default function Impact() {
  const { t } = useLanguage()
  const im = t.impact

  return (
    <section id="impact" className="bg-ink px-5 py-24 text-white md:px-[8%] md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <SectionLabel icon={ChartLine}>{im.label}</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{im.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">{im.text}</p>
          <Button to="#stories" className="mt-8">
            {im.cta}
          </Button>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {im.stats.map((stat, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={stat.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl bg-[#1b1b1b] p-7 ring-1 ring-white/5 transition hover:-translate-y-1 hover:ring-gold/40">
                  <Icon className="size-8 text-gold" aria-hidden="true" />
                  {stat.value != null && <Counter value={stat.value} />}
                  <h3 className="mt-3 text-xl font-semibold">{stat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{stat.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
