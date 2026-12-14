import { motion } from 'motion/react'
import { pillarByKey } from '../../data/pillars.js'
import ActiveBadge from '../ui/ActiveBadge.jsx'

// Full-width photo header used at the top of every inner page.
// pillar: optional pillar key; shows the label as a pill in that pillar's colour.
export default function PageHero({ image, label, title, subtitle, badge, pillar, children }) {
  const accent = pillar && pillarByKey[pillar]
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-black/55 to-black/25" />
      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-48 md:px-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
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
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.06] text-white sm:text-5xl md:text-7xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{subtitle}</p>}
        {children}
      </motion.div>
    </section>
  )
}
