import { Link } from 'react-router'
import { ArrowRight, BookOpen, CalendarClock, Check, GraduationCap, Languages, Monitor, Quote } from 'lucide-react'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionLabel from '../components/ui/SectionLabel.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
import { useLanguage } from '../i18n/context.js'
import pillarsContent from '../i18n/pages/pillars.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/hablo/hero.jpg'
import circleImage from '../assets/images/hablo/circle.jpg'
import circlesImage from '../assets/images/hablo/circles.jpg'
import workshopImage from '../assets/images/about.jpg'
import readersImage from '../assets/images/hablo/readers.jpg'
import givingImage from '../assets/images/hablo/giving.jpg'
import senior3Image from '../assets/images/hablo/senior3.jpg'
import keplerImage from '../assets/images/hablo/kepler.jpg'

const programIcons = [GraduationCap, Languages, Monitor, BookOpen]
const momentImages = [circlesImage, workshopImage, readersImage, givingImage]
const testimonialImages = [readersImage, senior3Image, keplerImage]

export default function HabloclassPage() {
  const { to } = useLanguage()
  const all = usePageContent(pillarsContent)
  const c = all.habloclass

  return (
    <>
      <PageHero pillar="habloclass" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} badge={all.common.active} />

      {/* Opening hours first: HABLOCLASS is running now. */}
      <section className="bg-white px-5 py-20 md:px-[8%]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-paper p-8 md:p-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <SectionLabel icon={CalendarClock} className="text-green">{c.hours.label}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink md:text-4xl">{c.hours.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{c.hours.text}</p>
            <Link to={to('/contact')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-green px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5">
              {c.hours.cta} <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <Reveal>
            <dl className="divide-y divide-[#e3d9c4]">
              {c.hours.slots.map((slot) => (
                <div key={slot.days} className="flex flex-wrap items-center justify-between gap-3 py-6">
                  <dt>
                    <span className="block text-lg font-semibold text-ink">{slot.days}</span>
                    <span className="block text-sm text-muted">{slot.note}</span>
                  </dt>
                  <dd className="font-serif text-3xl font-semibold text-green md:text-4xl">{slot.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <IdeaSection label={all.common.theIdea} {...c.idea} image={circleImage} />
      <Principles items={c.principles} />

      <section className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel className="text-green">{c.about.label}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink md:text-5xl">{c.about.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{c.about.text}</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {c.about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-forest p-6 text-white">
                  <p className="font-serif text-3xl font-bold text-gold">{s.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-24 md:px-[8%] md:py-28">
        <Reveal>
          <SectionTitle label={c.programs.label} title={c.programs.title} />
        </Reveal>
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.programs.items.map((item, i) => {
            const Icon = programIcons[i]
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="grid size-14 place-items-center rounded-2xl bg-green text-gold">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="bg-forest px-5 py-24 text-white md:px-[8%] md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>{c.coaching.label}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{c.coaching.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">{c.coaching.text}</p>
            <ul className="mt-8 space-y-4">
              {c.coaching.items.map((item) => (
                <li key={item} className="flex gap-3 text-lg">
                  <Check className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <Link to={to('/contact')} className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5">
              {c.coaching.cta} <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {momentImages.map((img, i) => (
              <Reveal key={c.moments.items[i].title} delay={i * 0.08}>
                <figure className="overflow-hidden rounded-2xl bg-white/5">
                  <img src={img} alt={c.moments.items[i].title} loading="lazy" className="aspect-square w-full object-cover" />
                  <figcaption className="p-4">
                    <p className="font-semibold">{c.moments.items[i].title}</p>
                    <p className="mt-1 text-sm text-white/65">{c.moments.items[i].text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <Reveal>
          <SectionTitle label={c.testimonials.label} title={c.testimonials.title} />
        </Reveal>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {c.testimonials.items.map((item, i) => (
            <Reveal key={item.group} delay={i * 0.1}>
              <figure className="h-full overflow-hidden rounded-3xl bg-paper">
                <img src={testimonialImages[i]} alt={item.group} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-7">
                  <Quote className="size-7 text-gold" aria-hidden="true" />
                  <blockquote className="mt-3 font-serif text-xl leading-snug text-ink">“{item.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <span className="block font-semibold text-green">{item.group}</span>
                    <span className="block text-sm text-muted">{item.meta}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-forest-deep px-5 py-24 text-center text-white md:px-[8%]">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{c.cta.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">{c.cta.text}</p>
          <Link to={to('/contact')} className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:-translate-y-0.5">
            {all.common.contactCta} <ArrowRight className="size-5" />
          </Link>
        </Reveal>
      </section>

      <OtherPillars current="habloclass" />
    </>
  )
}
