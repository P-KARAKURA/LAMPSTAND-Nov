import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import { pillarByKey } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import ActiveBadge from '../ui/ActiveBadge.jsx'

const factCols = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }

// Full-width photo header for inner pages, in the style of the home hero.
// pillar: optional pillar key (label pill and rule in that colour).
// facts: optional [{ label, value }] shown in a strip along the bottom, like the home pillar strip.
export default function PageHero({ image, label, title, subtitle, badge, pillar, facts, children }) {
  const { t, to } = useLanguage()
  const accent = pillar && pillarByKey[pillar]
  return (
    <section className="relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-forest-deep">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a160e]/85 via-[#0a160e]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a160e]/80 via-transparent to-[#0a160e]/40" />
      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1680px] px-5 pb-16 pt-48 md:px-8 xl:px-12 md:pb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[13px] text-white/60">
          <Link to={to('/')} className="hover:text-white">{t.nav.home}</Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-white/85">{label}</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          {accent ? (
            <span className={`inline-flex min-h-8 items-center rounded-full px-3.5 py-1 text-[13px] font-bold uppercase tracking-wider ${accent.bg} ${accent.onAccent}`}>
              {label}
            </span>
          ) : (
            <span className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-gold">
              <span className="h-0.5 w-7 bg-current" aria-hidden="true" />
              {label}
            </span>
          )}
          {badge && <ActiveBadge label={badge} />}
        </div>
        <h1 className="mt-6 max-w-4xl text-[44px] font-semibold leading-[1.04] text-white sm:text-6xl md:text-[76px]">{title}</h1>
        {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{subtitle}</p>}
        {children}
      </motion.div>

      {facts && (
        <dl className={`relative z-10 grid border-t border-white/20 bg-[#0a160e]/60 backdrop-blur-sm ${factCols[Math.min(facts.length, 3)]}`}>
          {facts.map((fact, i) => (
            <div key={fact.label} className={`px-5 py-5 text-white md:px-8 md:py-6 ${i > 0 ? 'border-t border-white/10 sm:border-l sm:border-t-0' : ''}`}>
              <span className={`mb-3 block h-1 w-7 rounded-sm ${accent ? accent.bg : 'bg-gold'}`} aria-hidden="true" />
              <dt className="text-[13px] text-white/65">{fact.label}</dt>
              <dd className="mt-1 font-serif text-lg font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
