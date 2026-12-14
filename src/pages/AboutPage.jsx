import CtaBand from '../components/page/CtaBand.jsx'
import IdeaSection from '../components/page/IdeaSection.jsx'
import PageHero from '../components/page/PageHero.jsx'
import Eyebrow from '../components/ui/Eyebrow.jsx'
import PillarTile from '../components/ui/PillarTile.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHead from '../components/ui/SectionHead.jsx'
import { pillars } from '../data/pillars.js'
import aboutContent from '../i18n/pages/about.js'
import { usePageContent } from '../i18n/usePageContent.js'
import heroImage from '../assets/images/about/hero.jpg'
import storyImage from '../assets/images/story-2.jpg'
import communityImage from '../assets/images/about.jpg'
import closingImage from '../assets/images/home/hero-2.jpg'

// Pillar colours reused as accents for lists (motto lines, value tags).
const dots = ['bg-hablo', 'bg-somewhere', 'bg-arts', 'bg-tea', 'bg-gold', 'bg-green']

function Paragraphs({ items, className = 'text-body' }) {
  return (
    <div className={`space-y-4 text-[17px] leading-relaxed ${className}`}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

export default function AboutPage() {
  const c = usePageContent(aboutContent)
  const [story, mission, vision] = c.sections

  return (
    <>
      <PageHero image={heroImage} label={c.hero.label} title={c.hero.title} subtitle={c.hero.text} />

      {/* Main message: big statement on the left, the text on the right */}
      <section className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1680px] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{c.message.label}</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.2] text-ink md:text-[42px]">{c.message.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Paragraphs items={c.message.paragraphs} />
          </Reveal>
        </div>
      </section>

      <div id={story.id}>
        <IdeaSection label={`${story.number} · ${story.label}`} title={story.title} paragraphs={story.paragraphs} image={storyImage} />
      </div>

      {/* Mission and vision side by side */}
      <section className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1680px] gap-6 lg:grid-cols-2">
          {[mission, vision].map((s, i) => (
            <Reveal
              key={s.id}
              delay={i * 0.1}
              className={`relative overflow-hidden rounded-[28px] p-8 md:p-12 ${i === 0 ? 'bg-forest text-white' : 'bg-sand text-ink'}`}
            >
              <span id={s.id} className="absolute -top-28" aria-hidden="true" />
              <span className={`block font-serif text-6xl font-semibold leading-none ${i === 0 ? 'text-gold' : 'text-green'}`}>{s.number}</span>
              <Eyebrow className={`mt-6 ${i === 0 ? 'text-gold' : 'text-green'}`}>{s.label}</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-[36px]">{s.title}</h2>
              <Paragraphs items={s.paragraphs} className={`mt-6 ${i === 0 ? 'text-white/75' : 'text-body'}`} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="objectives" className="bg-forest px-5 py-16 text-white md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead dark label={`${c.objectives.number} · ${c.objectives.label}`} title={c.objectives.title} aside={c.objectives.text} />
          <Reveal className="grid gap-px overflow-hidden rounded-3xl bg-white/12 md:grid-cols-2 lg:grid-cols-3">
            {c.objectives.items.map((item, i) => (
              <div key={item.title} className="bg-forest-2 p-8 md:p-9">
                <span className="block font-serif text-5xl font-semibold leading-none text-gold">0{i + 1}</span>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2.5 leading-relaxed text-white/65">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="approach" className="bg-cream px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1680px] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{`${c.approach.number} · ${c.approach.label}`}</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.1] text-ink md:text-[48px]">{c.approach.title}</h2>
            <ul className="mt-10 overflow-hidden rounded-3xl bg-white">
              {c.approach.motto.map((line, i) => (
                <li key={line} className="flex items-center gap-4 border-b border-[#efe6d4] px-7 py-5 font-serif text-2xl italic text-ink last:border-0">
                  <span className={`size-3 shrink-0 rounded-full ${dots[i]}`} aria-hidden="true" /> {line}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Paragraphs items={c.approach.paragraphs} />
          </Reveal>
        </div>
      </section>

      <section id="values" className="bg-sand px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={`${c.values.number} · ${c.values.label}`} title={c.values.title} />
          <Reveal className="flex flex-wrap gap-3">
            {c.values.tags.map((tag, i) => (
              <span key={tag} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-[17px] font-semibold text-ink">
                <span className={`size-2.5 rounded-full ${dots[i % dots.length]}`} aria-hidden="true" /> {tag}
              </span>
            ))}
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.values.paragraphs.map((p, i) => (
              <Reveal key={p} delay={i * 0.08} className="rounded-3xl bg-white p-8 text-[16px] leading-relaxed text-body">
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="what-we-do" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
        <div className="mx-auto max-w-[1680px]">
          <SectionHead label={`${c.whatWeDo.number} · ${c.whatWeDo.label}`} title={c.whatWeDo.title} aside={c.whatWeDo.text} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.key} delay={i * 0.08}>
                <PillarTile pillar={pillar} index={i} short />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div id="community">
        <IdeaSection
          label={`${c.community.number} · ${c.community.label}`}
          title={c.community.title}
          paragraphs={c.community.paragraphs}
          highlight={c.community.quote}
          image={communityImage}
        />
      </div>

      <div id="closing">
        <CtaBand image={closingImage} label="Lampstand" title={c.closing.title} text={c.closing.paragraphs} quote={c.closing.motto} cta={c.closing.cta} />
      </div>
    </>
  )
}
