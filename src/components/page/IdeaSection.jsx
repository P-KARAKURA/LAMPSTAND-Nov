import { pillarByKey } from '../../data/pillars.js'
import Eyebrow from '../ui/Eyebrow.jsx'
import Reveal from '../ui/Reveal.jsx'

// "The idea" block, laid out like the home About section: text on the left,
// a photo with the highlight quote as a card on the right.
export default function IdeaSection({ label, title, lead, paragraphs, highlight, image, imageAlt = '', pillar }) {
  const accent = pillar ? pillarByKey[pillar] : null
  return (
    <section className="bg-cream px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className={`mx-auto grid max-w-[1680px] gap-14 ${image ? 'lg:grid-cols-[1.05fr_0.95fr] lg:gap-20' : 'max-w-4xl'}`}>
        <Reveal>
          <Eyebrow className={accent ? accent.text : 'text-green'}>{label}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] text-ink md:text-[52px]">{title}</h2>
          {lead && <p className="mt-7 text-xl leading-relaxed text-ink">{lead}</p>}
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-body">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {highlight && !image && (
            <blockquote className="mt-10 border-l-4 border-gold pl-6 font-serif text-2xl italic leading-snug text-ink md:text-3xl">{highlight}</blockquote>
          )}
        </Reveal>
        {image && (
          <Reveal className="relative lg:sticky lg:top-32 lg:self-start">
            <img src={image} alt={imageAlt} loading="lazy" className="aspect-[4/5] w-full rounded-[28px] object-cover" />
            {highlight && (
              <blockquote className="relative -mt-24 ml-6 mr-6 rounded-[20px] bg-forest p-7 font-serif text-xl italic leading-snug text-white shadow-xl md:-ml-10 md:mr-10 md:text-2xl">
                <span className="mb-2 block text-5xl leading-[0.6] text-gold not-italic" aria-hidden="true">“</span>
                {highlight}
              </blockquote>
            )}
          </Reveal>
        )}
      </div>
    </section>
  )
}
