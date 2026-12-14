import { Link } from 'react-router'
import { ArrowRight, BookOpen, Check, GraduationCap, Languages, Monitor } from 'lucide-react'
import CtaBand from '../components/page/CtaBand.jsx'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import HoursCard from '../components/ui/HoursCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHead from '../components/ui/SectionHead.jsx'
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
  const heroFacts = [
    ...c.hours.slots.map((s) => ({ label: s.days, value: s.time })),
    { label: c.about.stats[0].label, value: c.about.stats[0].value },
  ]

  return (
    <>
      <PageHero pillar="habloclass" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} badge={all.common.active} facts={heroFacts} />

      {/* Opening hours first: HABLOCLASS is running now. */}
      <section id="hours" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={c.hours.label} labelClass="text-hablo" title={c.hours.title} aside={c.hours.text} />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
            <Reveal>
              <HoursCard title={c.hours.label} className="h-full" />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col rounded-[28px] bg-forest p-8 text-white md:px-12 md:py-11">
              <Eyebrow className="text-hablo-light">{c.about.label}</Eyebrow>
              <h3 className="mt-5 text-3xl font-semibold leading-tight md:text-[38px]">{c.about.title}</h3>
              <p className="mt-4 flex-1 text-[17px] leading-relaxed text-white/75">{c.about.text}</p>
              <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/12 sm:grid-cols-3">
                {c.about.stats.map((s) => (
                  <div key={s.label} className="bg-forest-2 p-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-serif text-2xl font-semibold text-hablo-light">{s.value}</dd>
                    <p className="mt-1.5 text-[13px] leading-snug text-white/60">{s.label}</p>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <IdeaSection pillar="habloclass" label={all.common.theIdea} {...c.idea} image={circleImage} />
      <Principles pillar="habloclass" items={c.principles} />

      <section id="programs" className="bg-sand px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={c.programs.label} title={c.programs.title} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.programs.items.map((item, i) => {
              const Icon = programIcons[i]
              return (
                <Reveal key={item.title} delay={i * 0.08} className="rounded-3xl bg-white p-8 md:py-10">
                  <span className="grid size-14 place-items-center rounded-2xl bg-[#f7e7bf] text-[#8a5a00]">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[22px] font-semibold leading-tight text-ink">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-body">{item.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="coaching" className="bg-forest px-5 py-16 text-white md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1680px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow className="text-gold">{c.coaching.label}</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.12] md:text-5xl">{c.coaching.title}</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">{c.coaching.text}</p>
            <ul className="mt-8 space-y-4">
              {c.coaching.items.map((item) => (
                <li key={item} className="flex gap-3 text-[17px]">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-hablo text-ink">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to={to('/contact')} className="mt-10 inline-flex h-14 items-center gap-2.5 rounded-full bg-gold px-7 font-semibold text-ink transition hover:-translate-y-0.5">
              {c.coaching.cta} <ArrowRight className="size-[18px]" />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {momentImages.map((img, i) => (
              <Reveal key={c.moments.items[i].title} delay={i * 0.08} className={i % 2 === 1 ? 'sm:mt-12' : ''}>
                <figure className="group relative overflow-hidden rounded-[20px]">
                  <img src={img} alt={c.moments.items[i].title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                    <p className="font-semibold">{c.moments.items[i].title}</p>
                    <p className="mt-1 hidden text-sm text-white/70 sm:block">{c.moments.items[i].text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-cream px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={c.testimonials.label} title={c.testimonials.title} />
          <div className="grid gap-6 md:grid-cols-3">
            {c.testimonials.items.map((item, i) => (
              <Reveal as="figure" key={item.group} delay={i * 0.1} className="flex flex-col overflow-hidden rounded-[28px] bg-white">
                <img src={testimonialImages[i]} alt={item.group} loading="lazy" className="h-60 w-full object-cover" />
                <div className="flex flex-1 flex-col p-8">
                  <span className="block font-serif text-6xl leading-[0.5] text-hablo" aria-hidden="true">“</span>
                  <blockquote className="mt-4 flex-1 font-serif text-xl italic leading-snug text-ink">{item.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-[#e3d9c4] pt-5">
                    <span className="block font-semibold text-ink">{item.group}</span>
                    <span className="block text-sm text-body">{item.meta}</span>
                  </figcaption>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image={circlesImage} label={c.hero.label} title={c.cta.title} text={c.cta.text} cta={all.common.contactCta} />
      <OtherPillars current="habloclass" />
    </>
  )
}
