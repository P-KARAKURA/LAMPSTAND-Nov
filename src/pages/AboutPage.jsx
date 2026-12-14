import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/page/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionLabel from '../components/ui/SectionLabel.jsx'
import { pillars } from '../data/pillars.js'
import { useLanguage } from '../i18n/context.js'
import aboutContent from '../i18n/pages/about.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/about/hero.jpg'
import storyImage from '../assets/images/story-2.jpg'
import communityImage from '../assets/images/about.jpg'

function Numbered({ number, label, title, dark }) {
  return (
    <>
      <SectionLabel className={dark ? '' : 'text-green'}>
        {number} — {label}
      </SectionLabel>
      <h2 className={`mt-4 text-3xl font-semibold leading-tight md:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
    </>
  )
}

function Paragraphs({ items, dark }) {
  return (
    <div className={`space-y-5 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

export default function AboutPage() {
  const { t, to } = useLanguage()
  const c = usePageContent(aboutContent)
  const sectionImages = [storyImage, null, null]

  return (
    <>
      <PageHero image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.text} />

      <section className="bg-sage px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <SectionLabel className="text-green">{c.message.label}</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink md:text-5xl">{c.message.title}</h2>
            <div className="mt-8">
              <Paragraphs items={c.message.paragraphs} />
            </div>
          </Reveal>
        </div>
      </section>

      {c.sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`px-5 py-24 md:px-[8%] md:py-28 ${i % 2 === 0 ? 'bg-white' : 'bg-paper'}`}
        >
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Numbered number={s.number} label={s.label} title={s.title} />
              {sectionImages[i] && (
                <img src={sectionImages[i]} alt="" loading="lazy" className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
              )}
            </Reveal>
            <Reveal>
              <Paragraphs items={s.paragraphs} />
            </Reveal>
          </div>
        </section>
      ))}

      <section id="objectives" className="bg-forest px-5 py-24 text-white md:px-[8%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <Numbered dark number={c.objectives.number} label={c.objectives.label} title={c.objectives.title} />
            <p className="mt-6 text-lg leading-relaxed text-white/75">{c.objectives.text}</p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.objectives.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                  <span className="font-serif text-3xl font-bold text-gold">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Numbered number={c.approach.number} label={c.approach.label} title={c.approach.title} />
            <ul className="mt-10 space-y-3">
              {c.approach.motto.map((line) => (
                <li key={line} className="flex items-center gap-3 font-serif text-2xl text-green">
                  <Check className="size-6 text-gold" aria-hidden="true" /> {line}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <Paragraphs items={c.approach.paragraphs} />
          </Reveal>
        </div>
      </section>

      <section id="values" className="bg-paper px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <Numbered number={c.values.number} label={c.values.label} title={c.values.title} />
            <div className="mt-8 flex flex-wrap gap-3">
              {c.values.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-green px-5 py-2 font-semibold text-white">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Paragraphs items={c.values.paragraphs} />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="what-we-do" className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <Numbered number={c.whatWeDo.number} label={c.whatWeDo.label} title={c.whatWeDo.title} />
            <p className="mt-6 text-lg leading-relaxed text-muted">{c.whatWeDo.text}</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ key, path, icon: Icon }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <Link
                  to={to(path)}
                  className="group flex h-full flex-col rounded-3xl bg-paper p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-green text-gold">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-ink">{t.programs.cards[key].title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{t.programs.cards[key].text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-green group-hover:gap-3">
                    {t.programs.cards[key].link} <ArrowRight className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="bg-sage px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Numbered number={c.community.number} label={c.community.label} title={c.community.title} />
            <img src={communityImage} alt="" loading="lazy" className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
          </Reveal>
          <Reveal>
            <Paragraphs items={c.community.paragraphs} />
            <blockquote className="mt-10 border-l-4 border-gold pl-6 font-serif text-2xl italic leading-snug text-ink">
              {c.community.quote}
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section id="closing" className="bg-forest-deep px-5 py-24 text-center text-white md:px-[8%] md:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <SectionLabel>— LAMPSTAND</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{c.closing.title}</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
            {c.closing.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-10 font-serif text-2xl italic text-gold">{c.closing.motto}</p>
          <Link
            to={to('/contact')}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:-translate-y-0.5"
          >
            {c.closing.cta} <ArrowRight className="size-5" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}
