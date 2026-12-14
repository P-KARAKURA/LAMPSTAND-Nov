import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import ActiveBadge from '../ui/ActiveBadge.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

export default function Programs() {
  const { t, to, lang } = useLanguage()
  const p = t.programs
  const activeLabel = pillarsContent[lang].common.active

  return (
    <section id="programs" className="bg-white px-5 py-24 md:px-[8%] md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.label} title={p.title} aside={p.text} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ key, path, image, active, bg, textLight, onAccent }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <Link to={to(path)} className="group relative block h-[520px] overflow-hidden rounded-[28px] lg:h-[560px]">
                <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-[#08100a]/95" />
                <span className={`absolute left-6 top-6 inline-flex h-8 items-center rounded-full px-3.5 text-[13px] font-bold uppercase tracking-wider ${bg} ${onAccent}`}>
                  0{i + 1} · {p.cards[key].step}
                </span>
                {active && (
                  <span className="absolute right-6 top-6">
                    <ActiveBadge label={activeLabel} />
                  </span>
                )}
                <div className="absolute inset-x-7 bottom-7 text-white">
                  <h3 className="text-[28px] font-semibold leading-tight">{p.cards[key].title}</h3>
                  <p className={`mt-2 text-sm font-semibold ${textLight}`}>{p.cards[key].tagline}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{p.cards[key].text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold">
                    {p.explore} <ArrowRight className="size-[18px] transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
