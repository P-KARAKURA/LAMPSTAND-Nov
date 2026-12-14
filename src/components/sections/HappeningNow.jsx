import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { isUpcoming, santaCamp } from '../../data/events.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import HoursCard from '../ui/HoursCard.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

// HABLOCLASS opening hours, plus the Santa Camp card while the event is still ahead.
export default function HappeningNow() {
  const { t, to, lang } = useLanguage()
  const h = t.happening
  const event = pillarsContent[lang].somewhere.event
  const showEvent = isUpcoming(santaCamp)

  return (
    <section id="happening" className="bg-white px-5 pb-24 md:px-8 xl:px-12 md:pb-32">
      <div className="mx-auto max-w-[1680px]">
        <SectionHead label={h.label} title={h.title} aside={h.text} />
        <div className={`grid gap-6 ${showEvent ? 'lg:grid-cols-[1fr_1.05fr]' : ''}`}>
          <Reveal>
            <HoursCard title={h.hoursTitle} sub={h.hoursSub} className="h-full" />
          </Reveal>

          {showEvent && (
            <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-santa p-8 text-white md:px-12 md:py-11">
              <span className="absolute -right-8 -top-8 size-56 rounded-full bg-white/[0.07]" aria-hidden="true" />
              <span className="absolute -bottom-16 right-16 size-40 rounded-full bg-white/5" aria-hidden="true" />
              <div className="relative">
                <span className="inline-flex min-h-8 items-center rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-bold uppercase tracking-[0.08em]">{h.eventTag}</span>
                <h3 className="mt-6 text-5xl font-semibold leading-none md:text-[52px]">
                  Santa <em className="font-normal text-santa-light">Camp</em>
                </h3>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/85">{event.text}</p>
                <dl className="mt-7 flex flex-wrap gap-3">
                  {event.facts.map((fact) => (
                    <div key={fact.label} className="rounded-2xl bg-white/10 px-5 py-4">
                      <dt className="text-xs uppercase tracking-[0.1em] text-white/65">{fact.label}</dt>
                      <dd className="mt-1 text-[17px] font-bold">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link to={to(santaCamp.path)} className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-santa-light px-7 font-semibold text-[#3b0d0d] transition hover:-translate-y-0.5">
                  {h.eventCta} <ArrowRight className="size-[18px]" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
