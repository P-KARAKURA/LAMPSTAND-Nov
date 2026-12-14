import CtaBand from '../components/page/CtaBand.jsx'
import Gallery from '../components/page/Gallery.jsx'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import SectionHead from '../components/ui/SectionHead.jsx'
import pillarsContent from '../i18n/pages/pillars.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/arts/hero.jpg'
import barren from '../assets/images/arts/barren-land.jpg'
import spirit from '../assets/images/arts/spirit.jpg'
import eyes from '../assets/images/arts/eyes.jpg'
import bukavu from '../assets/images/arts/bukavu.jpg'
import football from '../assets/images/arts/football.jpg'

const galleryImages = [barren, spirit, eyes, bukavu, football]

export default function ArtsPage() {
  const all = usePageContent(pillarsContent)
  const c = all.arts
  const items = c.gallery.items.map((item, i) => ({ ...item, image: galleryImages[i] }))

  return (
    <>
      <PageHero pillar="arts" image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.subtitle} />
      <IdeaSection pillar="arts" label={all.common.theIdea} {...c.idea} image={spirit} />
      <Principles pillar="arts" items={c.principles} />
      <section id="gallery" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={c.gallery.label} labelClass="text-arts" title={c.gallery.title} aside={c.gallery.text} />
          <Gallery items={items} pillar="arts" />
        </div>
      </section>
      <CtaBand image={bukavu} label={c.hero.label} title={c.gallery.closing} cta={all.common.contactCta} />
      <OtherPillars current="arts" />
    </>
  )
}
