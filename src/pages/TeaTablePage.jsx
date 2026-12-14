import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { useLanguage } from '../i18n/context.js'
import pillarsContent from '../i18n/pages/pillars.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/tea/hero.jpg'
import tableImage from '../assets/images/tea/table.jpg'
import sharingImage from '../assets/images/tea/sharing.jpg'

export default function TeaTablePage() {
  const { to } = useLanguage()
  const all = usePageContent(pillarsContent)
  const c = all.teaTable

  return (
    <>
      <PageHero pillar="teaTable" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} />
      <IdeaSection label={all.common.theIdea} {...c.idea} image={tableImage} />
      <Principles items={c.principles} />
      <section className="relative overflow-hidden px-5 py-32 text-center text-white md:px-[8%]">
        <img src={sharingImage} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-forest-deep/80" />
        <Reveal className="relative mx-auto max-w-3xl">
          <h2 className="text-4xl font-semibold md:text-6xl">{c.closing.title}</h2>
          <p className="mt-6 font-serif text-2xl italic text-gold">{c.closing.text}</p>
          <Link to={to('/contact')} className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:-translate-y-0.5">
            {c.closing.cta} <ArrowRight className="size-5" />
          </Link>
        </Reveal>
      </section>
      <OtherPillars current="teaTable" />
    </>
  )
}
