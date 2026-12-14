import { motion } from 'motion/react'

// Full-width photo header used at the top of every inner page.
export default function PageHero({ image, label, title, subtitle, badge, children }) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-black/55 to-black/25" />
      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">{label}</span>
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
              <span className="size-2 rounded-full bg-[#2fb35a]" /> {badge}
            </span>
          )}
        </div>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-7xl">
          {title}
        </h1>
        {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{subtitle}</p>}
        {children}
      </motion.div>
    </section>
  )
}
