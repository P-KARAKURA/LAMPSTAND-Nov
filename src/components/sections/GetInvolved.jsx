import { ArrowRight, Handshake, HandHeart, PenTool, Utensils } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import involvedImage from '../../assets/images/get-involved.jpg'

const icons = [Handshake, Utensils, PenTool]

export default function GetInvolved() {
  const { t } = useLanguage()
  const g = t.getInvolved

  return (
    <section id="get-involved" className="bg-paper px-5 py-24 md:px-[8%] md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <Reveal>
          <SectionLabel icon={HandHeart} className="text-green">
            {g.label}
          </SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink md:text-5xl">
            {g.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{g.text}</p>
          <Button to="#contact" variant="green" className="mt-8">
            {g.cta}
          </Button>
          <img
            src={involvedImage}
            alt={g.imageAlt}
            loading="lazy"
            className="mt-10 aspect-video w-full rounded-3xl object-cover shadow-xl"
          />
        </Reveal>

        <div className="flex flex-col justify-center gap-5">
          {g.cards.map((card, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={card.title} delay={i * 0.1}>
                <div className="flex gap-5 rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-green text-gold">
                    <Icon className="size-7" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{card.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{card.text}</p>
                    <a
                      href={card.href}
                      className="mt-3 inline-flex items-center gap-2 font-semibold text-green hover:gap-3"
                    >
                      {card.link} <ArrowRight className="size-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
