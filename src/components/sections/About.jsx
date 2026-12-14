import { Link } from 'react-router'
import { ArrowRight, Compass } from 'lucide-react'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'
import aboutImage from '../../assets/images/about.jpg'

export default function About() {
  const { t, to } = useLanguage()
  const a = t.about

  return (
    <section id="about" className="bg-sage px-5 py-24 md:px-[8%] md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="lg:sticky lg:top-28">
          <img
            src={aboutImage}
            alt={a.imageAlt}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
          />
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel icon={Compass} className="text-green">
              {a.label}
            </SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink md:text-5xl">
              {a.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#333]">{a.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{a.body}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map(({ key, path, icon: Icon }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <div className="group h-full rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="grid size-12 place-items-center rounded-xl bg-green/10 text-green transition group-hover:bg-green group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-ink">{a.cards[key].title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{a.cards[key].text}</p>
                  <Link
                    to={to(path)}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-green hover:gap-3"
                  >
                    {a.cards[key].link} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <Link
              to={to('/about')}
              className="inline-flex items-center gap-3 rounded-full bg-green px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a]"
            >
              {a.cta} <ArrowRight className="size-5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
