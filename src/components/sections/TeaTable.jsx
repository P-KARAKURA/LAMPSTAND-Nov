import { ArrowRight, Coffee, Lightbulb, Users } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

const icons = [Coffee, Lightbulb, Users, ArrowRight]

export default function TeaTable() {
  const { t } = useLanguage()
  const tt = t.teaTable

  return (
    <section id="tea-table" className="bg-forest px-5 pb-24 pt-24 text-white md:px-[8%] md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionLabel icon={Coffee}>{tt.label}</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{tt.title}</h2>
          {tt.paragraphs.map((p) => (
            <p key={p} className="mt-5 text-lg leading-relaxed text-white/75">
              {p}
            </p>
          ))}
          <Button to="#contact" className="mt-8">
            {tt.cta}
          </Button>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {tt.features.map((feature, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={feature.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10">
                  <div className="grid size-12 place-items-center rounded-full bg-gold/15 text-gold">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{feature.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <Reveal className="mx-auto mt-20 max-w-4xl text-center">
        <blockquote className="font-serif text-2xl italic leading-relaxed text-gold md:text-3xl">
          {tt.quote}
        </blockquote>
      </Reveal>
    </section>
  )
}
