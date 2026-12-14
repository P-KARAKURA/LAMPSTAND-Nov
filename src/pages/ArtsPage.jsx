import Gallery from '../components/page/Gallery.jsx'
import IdeaSection from '../components/page/IdeaSection.jsx'
import OtherPillars from '../components/page/OtherPillars.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Principles from '../components/page/Principles.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionTitle from '../components/ui/SectionTitle.jsx'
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
      <IdeaSection label={all.common.theIdea} {...c.idea} image={spirit} />
      <Principles items={c.principles} />
      <section id="gallery" className="bg-white px-5 py-24 md:px-[8%] md:py-28">
        <Reveal>
          <SectionTitle label={c.gallery.label} title={c.gallery.title} text={c.gallery.text} />
        </Reveal>
        <Gallery items={items} />
        <p className="mt-14 text-center font-serif text-2xl italic text-green">{c.gallery.closing}</p>
      </section>
      <OtherPillars current="arts" />
    </>
  )
}
