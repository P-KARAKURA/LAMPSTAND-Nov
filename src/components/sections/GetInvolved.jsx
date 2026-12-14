import { Link } from 'react-router'
import { ArrowRight, Camera, Coffee, Handshake } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

const cards = [
  { icon: Handshake, tint: 'bg-[#f7e7bf] text-[#8a5a00]', path: '/contact' },
  { icon: Coffee, tint: 'bg-[#d6efe0] text-tea', path: '/tea-table' },
  { icon: Camera, tint: 'bg-[#d7e8f0] text-somewhere', path: '/contact' },
]

export default function GetInvolved() {
  const { t, to } = useLanguage()
  const g = t.getInvolved

  return (
    <section id="get-involved" className="bg-sand px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto max-w-[1680px]">
        <SectionHead label={g.label} title={g.title} aside={g.text} />
        <div className="grid gap-6 md:grid-cols-3">
          {g.cards.map((card, i) => {
            const { icon: Icon, tint, path } = cards[i]
            return (
              <Reveal key={card.title} delay={i * 0.08} className="flex flex-col rounded-3xl bg-white p-8 md:px-9 md:py-10">
                <span className={`grid size-14 place-items-center rounded-2xl ${tint}`}>
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[26px] font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-body">{card.text}</p>
                <Link to={to(path)} className="mt-6 inline-flex items-center gap-2 font-semibold text-green hover:underline">
                  {card.link} <ArrowRight className="size-[18px]" />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
