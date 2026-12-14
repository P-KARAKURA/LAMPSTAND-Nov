import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'

// Links to the pillars other than the current one, shown at the bottom of each pillar page.
export default function OtherPillars({ current }) {
  const { t, to, lang } = useLanguage()
  const others = pillars.filter((p) => p.key !== current)
  return (
    <section className="bg-paper px-5 py-20 md:px-[8%]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-semibold text-ink md:text-3xl">{pillarsContent[lang].common.otherPillars}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {others.map(({ key, path, icon: Icon, bg, onAccent, active }) => (
            <Link
              key={key}
              to={to(path)}
              className="group flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${bg} ${onAccent}`}>
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-2 font-serif text-xl font-semibold text-ink">
                  {t.programs.cards[key].title}
                  {active && <span className="size-2 rounded-full bg-[#2fb35a]" title={pillarsContent[lang].common.active} aria-label={pillarsContent[lang].common.active} />}
                </span>
                <span className="block text-sm text-muted">{t.programs.cards[key].tagline}</span>
              </span>
              <ArrowRight className="size-5 text-green transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
