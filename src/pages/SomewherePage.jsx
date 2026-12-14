import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import CtaBand from '../components/page/CtaBand.jsx'
import Gallery from '../components/page/Gallery.jsx'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHead from '../components/ui/SectionHead.jsx'
import { isUpcoming, santaCamp } from '../data/events.js'
import { useLanguage } from '../i18n/context.js'
import pillarsContent from '../i18n/pages/pillars.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/somewhere/hero.jpg'
import santaImage from '../assets/images/somewhere/santa.jpg'
import ridge from '../assets/images/somewhere/ridge.jpg'
import brothers from '../assets/images/somewhere/brothers.jpg'
import joy from '../assets/images/somewhere/joy.jpg'
import readers from '../assets/images/hablo/readers.jpg'
import giving from '../assets/images/hablo/giving.jpg'
import lakeside from '../assets/images/somewhere/lakeside.jpg'
import water from '../assets/images/somewhere/water.jpg'

const galleryImages = [ridge, brothers, joy, readers, giving, lakeside, water]

export default function SomewherePage() {
  const { to } = useLanguage()
  const all = usePageContent(pillarsContent)
  const c = all.somewhere
  const items = c.gallery.items.map((item, i) => ({ ...item, image: galleryImages[i] }))
  const showEvent = isUpcoming(santaCamp)

  return (
    <>
      <PageHero
        pillar="somewhere"
        image={heroImage}
        label={c.hero.label}
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        badge={all.common.active}
        facts={showEvent ? c.event.facts.map((f) => ({ label: `Santa Camp · ${f.label}`, value: f.value })) : undefined}
      />

      {showEvent && (
        <section id="santa-camp" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
          <Reveal className="relative mx-auto grid max-w-[1680px] overflow-hidden rounded-[28px] bg-santa text-white lg:grid-cols-[1.15fr_1fr]">
            <span className="absolute -left-10 -top-10 size-56 rounded-full bg-white/[0.07]" aria-hidden="true" />
            <span className="absolute -bottom-16 left-1/3 size-40 rounded-full bg-white/5" aria-hidden="true" />
            <div className="relative p-8 md:px-12 md:py-14">
              <span className="inline-flex min-h-8 items-center rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-bold uppercase tracking-[0.08em]">{c.event.label}</span>
              <h2 className="mt-6 text-5xl font-semibold leading-none md:text-[64px]">
                Santa <em className="font-normal text-santa-light">Camp</em>
              </h2>
              <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/85">{c.event.text}</p>
              <dl className="mt-8 flex flex-wrap gap-3">
                {c.event.facts.map((fact) => (
                  <div key={fact.label} className="rounded-2xl bg-white/10 px-5 py-4">
                    <dt className="text-xs uppercase tracking-[0.1em] text-white/65">{fact.label}</dt>
                    <dd className="mt-1 text-[17px] font-bold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <Link to={to('/contact')} className="mt-9 inline-flex h-14 items-center gap-2.5 rounded-full bg-santa-light px-7 font-semibold text-[#3b0d0d] transition hover:-translate-y-0.5">
                {c.event.cta} <ArrowRight className="size-[18px]" />
              </Link>
            </div>
            <img src={santaImage} alt="" loading="lazy" className="relative h-full min-h-80 w-full object-cover" />
          </Reveal>
        </section>
      )}

      <IdeaSection pillar="somewhere" label={all.common.theIdea} {...c.idea} image={lakeside} />
      <Principles pillar="somewhere" items={c.principles} />

      <section id="gallery" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={c.gallery.label} labelClass="text-somewhere" title={c.gallery.title} aside={c.gallery.text} />
          <Gallery items={items} pillar="somewhere" />
        </div>
      </section>

      <CtaBand image={ridge} label={c.hero.label} title={c.gallery.closing} cta={all.common.contactCta} />
      <OtherPillars current="somewhere" />
    </>
  )
}
