import CtaBand from '../components/page/CtaBand.jsx'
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
  const { t } = useLanguage()
  const all = usePageContent(pillarsContent)
  const c = all.teaTable

  return (
    <>
      <PageHero pillar="teaTable" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} />
      <IdeaSection pillar="teaTable" label={all.common.theIdea} {...c.idea} image={tableImage} />
      <Principles pillar="teaTable" items={c.principles} />

      {/* The home page quote belongs to Tea Table, so it is repeated here. */}
      <section className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <Reveal as="figure" className="mx-auto max-w-4xl text-center">
          <span className="block font-serif text-8xl leading-[0.6] text-tea" aria-hidden="true">“</span>
          <blockquote className="mt-5 font-serif text-3xl italic leading-snug text-ink md:text-[40px] md:leading-[1.3]">{t.quote.text}</blockquote>
          <figcaption className="mt-7 text-sm uppercase tracking-[0.16em] text-body">{t.quote.cite}</figcaption>
        </Reveal>
      </section>

      <CtaBand image={sharingImage} label={c.hero.label} title={c.closing.title} quote={c.closing.text} cta={c.closing.cta} />
      <OtherPillars current="teaTable" />
    </>
  )
}
