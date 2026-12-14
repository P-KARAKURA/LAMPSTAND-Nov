import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import santa from '../../assets/images/somewhere/santa.jpg'
import joy from '../../assets/images/somewhere/joy.jpg'
import eyes from '../../assets/images/arts/eyes.jpg'
import sunset from '../../assets/images/home/g-sunset.jpg'
import friends from '../../assets/images/home/g-friends.jpg'
import kids from '../../assets/images/home/g-kids.jpg'
import team from '../../assets/images/home/g-team.jpg'
import hills from '../../assets/images/home/g-hills.jpg'

// Order matters: with these spans the 4-column grid fills without holes.
const photos = [
  { src: santa, span: 'row-span-2' },
  { src: sunset, span: 'col-span-2' },
  { src: eyes },
  { src: friends },
  { src: joy },
  { src: kids, span: 'row-span-2' },
  { src: team, span: 'col-span-2' },
  { src: hills },
]

export default function GalleryStrip() {
  const { t, to } = useLanguage()
  const g = t.gallery

  return (
    <section id="gallery" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto max-w-[1680px]">
        <SectionHead
          label={g.label}
          labelClass="text-somewhere"
          title={g.title}
          aside={
            <Link to={to('/somewhere-in-africa#gallery')} className="inline-flex items-center gap-2 font-semibold text-green hover:underline">
              {g.link} <ArrowRight className="size-[18px]" />
            </Link>
          }
        />
        <Reveal className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-4 md:gap-4">
          {photos.map(({ src, span = '' }, i) => (
            <img key={i} src={src} alt={g.alt} loading="lazy" className={`size-full rounded-[20px] object-cover ${span.includes('row') ? span : ''} ${span.includes('col') ? 'md:col-span-2' : ''}`} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
