import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import ActiveBadge from './ActiveBadge.jsx'

// Photo tile for one pillar: step pill, Active badge, title, tagline and link.
// Used on the home page (tall) and at the bottom of the pillar and About pages (short).
export default function PillarTile({ pillar, index, short = false }) {
  const { t, to, lang } = useLanguage()
  const { key, path, image, active, bg, textLight, onAccent } = pillar
  const card = t.programs.cards[key]

  return (
    <Link
      to={to(path)}
      className={`group relative block overflow-hidden rounded-[28px] ${short ? 'h-[400px]' : 'h-[520px] lg:h-[560px]'}`}
    >
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-[#08100a]/95" />
      <span className={`absolute left-6 top-6 inline-flex h-8 items-center rounded-full px-3.5 text-[13px] font-bold uppercase tracking-wider ${bg} ${onAccent}`}>
        0{index + 1} · {card.step}
      </span>
      {active && (
        <span className="absolute right-6 top-6">
          <ActiveBadge label={pillarsContent[lang].common.active} />
        </span>
      )}
      <div className="absolute inset-x-7 bottom-7 text-white">
        <h3 className={`font-semibold leading-tight ${short ? 'text-2xl' : 'text-[28px]'}`}>{card.title}</h3>
        <p className={`mt-2 text-sm font-semibold ${textLight}`}>{card.tagline}</p>
        {!short && <p className="mt-3 text-[15px] leading-relaxed text-white/80">{card.text}</p>}
        <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold">
          {t.programs.explore} <ArrowRight className="size-[18px] transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
