import Reveal from '../ui/Reveal.jsx'
import SectionLabel from '../ui/SectionLabel.jsx'

// "The idea" block: heading and lead on the left, body text and a highlighted quote on the right.
export default function IdeaSection({ label, title, lead, paragraphs, highlight, image, imageAlt = '' }) {
  return (
    <section className="bg-paper px-5 py-24 md:px-[8%] md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel className="text-green">{label}</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink md:text-5xl">{title}</h2>
          {lead && <p className="mt-6 text-xl leading-relaxed text-[#333]">{lead}</p>}
          {image && (
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            />
          )}
        </Reveal>
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {highlight && (
            <blockquote className="mt-10 border-l-4 border-gold pl-6 font-serif text-2xl italic leading-snug text-ink md:text-3xl">
              {highlight}
            </blockquote>
          )}
        </Reveal>
      </div>
    </section>
  )
}
