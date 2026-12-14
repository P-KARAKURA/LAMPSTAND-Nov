import { Link } from 'react-router'
import { ArrowRight, CalendarClock, PartyPopper } from 'lucide-react'
import { ContactForm } from '../components/sections/Contact.jsx'
import { WhatsAppIcon } from '../components/ui/BrandIcons.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionLabel from '../components/ui/SectionLabel.jsx'
import { socials } from '../data/socials.js'
import { useLanguage } from '../i18n/context.js'

export default function ContactPage() {
  const { t, to } = useLanguage()
  const c = t.contactPage

  return (
    <section className="bg-paper px-5 pb-24 pt-36 md:px-[8%] md:pt-44">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="h-full rounded-[2rem] bg-forest p-8 text-white md:p-12">
            <SectionLabel>{c.label}</SectionLabel>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{c.text}</p>

            {socials.whatsapp && (
              <a
                href={socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-[#25d366] text-white">
                  <WhatsAppIcon className="size-6" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">{c.whatsappLabel}</span>
                  <span className="block font-semibold">{c.whatsappCta}</span>
                </span>
              </a>
            )}

            <div className="mt-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="flex items-center gap-2 text-sm font-semibold text-gold">
                <CalendarClock className="size-4" aria-hidden="true" /> {c.hoursLabel}
              </p>
              <ul className="mt-2 space-y-1 text-white/85">
                {c.hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <Link
              to={to('/somewhere-in-africa#santa-camp')}
              className="mt-4 block rounded-2xl bg-[#7f1d1d] p-5 transition hover:bg-[#8f2424]"
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-[#ffd27a]">
                <PartyPopper className="size-4" aria-hidden="true" /> {c.eventLabel}
              </p>
              <p className="mt-1 text-white/90">{c.eventText}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#ffd27a]">
                {c.eventLink} <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>
        </Reveal>
        <Reveal>
          <ContactForm className="h-full bg-white" />
        </Reveal>
      </div>
    </section>
  )
}
