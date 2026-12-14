import { Link } from 'react-router'
import { ArrowRight, Boxes } from 'lucide-react'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

export default function Programs() {
  const { t, to } = useLanguage()
  const p = t.programs

  return (
    <section id="programs" className="bg-paper px-5 py-24 md:px-[8%] md:py-32">
      <Reveal>
        <SectionTitle icon={Boxes} label={p.label} title={p.title} text={p.text} />
      </Reveal>

      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map(({ key, path, icon: Icon }, i) => (
          <Reveal key={key} delay={i * 0.08}>
            <article className="group flex h-full flex-col rounded-3xl border-t-4 border-transparent bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-2xl">
              <div className="grid size-16 place-items-center rounded-2xl bg-green text-gold">
                <Icon className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-ink">{p.cards[key].title}</h3>
              <p className="mt-3 font-semibold text-green">{p.cards[key].tagline}</p>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{p.cards[key].text}</p>
              <Link
                to={to(path)}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-green group-hover:gap-3"
              >
                {p.cards[key].link} <ArrowRight className="size-4" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
