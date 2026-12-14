import { Link } from 'react-router'
import { ArrowRight, PartyPopper } from 'lucide-react'
import Gallery from '../components/page/Gallery.jsx'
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

  return (
    <>
      <PageHero pillar="somewhere" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} badge={all.common.active} />

      <section id="santa-camp" className="bg-white px-5 py-20 md:px-[8%]">
        <Reveal className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-santa text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="p-8 md:p-12">
            <SectionLabel icon={PartyPopper} className="text-santa-light">{c.event.label}</SectionLabel>
            <h2 className="mt-4 font-serif text-5xl font-semibold md:text-6xl">{c.event.title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{c.event.text}</p>
            <dl className="mt-8 flex flex-wrap gap-3">
              {c.event.facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl bg-white/10 px-5 py-3">
                  <dt className="text-xs uppercase tracking-wider text-white/65">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Link to={to('/contact')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-santa-light px-7 py-3.5 font-semibold text-[#3b0d0d] transition hover:-translate-y-0.5">
              {c.event.cta} <ArrowRight className="size-4" />
            </Link>
          </div>
          <img src={santaImage} alt="" loading="lazy" className="h-full min-h-72 w-full object-cover" />
        </Reveal>
      </section>

      <IdeaSection label={all.common.theIdea} {...c.idea} />
      <Principles items={c.principles} />

      <section id="gallery" className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <Reveal>
          <SectionTitle label={c.gallery.label} title={c.gallery.title} text={c.gallery.text} />
        </Reveal>
        <Gallery items={items} />
        <p className="mt-14 text-center font-serif text-2xl italic text-green">{c.gallery.closing}</p>
      </section>

      <OtherPillars current="somewhere" />
    </>
  )
}
