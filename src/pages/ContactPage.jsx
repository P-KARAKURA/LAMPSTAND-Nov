import { Link } from 'react-router'
import { ArrowRight, CalendarClock, PartyPopper } from 'lucide-react'
import { ContactDetails, ContactForm } from '../components/sections/Contact.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { isUpcoming, santaCamp } from '../data/events.js'
import { useLanguage } from '../i18n/context.js'
import pillarsContent from '../i18n/pages/pillars.js'

export default function ContactPage() {
  const { t, to, lang } = useLanguage()
  const c = t.contactPage
  const { hours } = pillarsContent[lang].habloclass

  return (
    <section className="bg-cream px-5 pb-24 pt-40 md:px-8 xl:px-12 md:pt-48">
      <Reveal className="mx-auto grid max-w-[1680px] overflow-hidden rounded-[28px] shadow-sm lg:grid-cols-[480px_1fr]">
        <div className="bg-forest p-8 text-white md:px-12 md:py-14">
          <Eyebrow className="text-gold">{c.label}</Eyebrow>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.12] md:text-5xl">{c.title}</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/75">{c.text}</p>
          <ContactDetails />

          <div className="mt-8 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <p className="flex items-center gap-2 text-sm font-semibold text-hablo-light">
              <CalendarClock className="size-4" aria-hidden="true" /> {c.hoursLabel}
            </p>
            <ul className="mt-3 space-y-2">
              {hours.slots.map((slot) => (
                <li key={slot.days} className="flex flex-wrap justify-between gap-2 text-white/85">
                  <span>{slot.days}</span>
                  <strong className="font-serif font-semibold text-white">{slot.time}</strong>
                </li>
              ))}
            </ul>
          </div>

          {isUpcoming(santaCamp) && (
            <Link to={to(santaCamp.path)} className="mt-4 block rounded-2xl bg-santa p-5 transition hover:brightness-110">
              <p className="flex items-center gap-2 text-sm font-semibold text-santa-light">
                <PartyPopper className="size-4" aria-hidden="true" /> {c.eventLabel}
              </p>
              <p className="mt-1 text-white/90">{c.eventText}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-santa-light">
                {c.eventLink} <ArrowRight className="size-4" />
              </span>
            </Link>
          )}
        </div>
        <ContactForm className="bg-white" />
      </Reveal>
    </section>
  )
}
