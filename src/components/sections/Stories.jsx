import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import circles from '../../assets/images/hablo/circles.jpg'
import story2 from '../../assets/images/home/story-2.jpg'
import story3 from '../../assets/images/home/story-3.jpg'

// Placeholder stories (text in content/en.js and fr.js). Colours follow the related pillar.
const media = [
  { image: circles, color: 'text-hablo' },
  { image: story2, color: 'text-arts' },
  { image: story3, color: 'text-somewhere' },
]

export default function Stories() {
  const { t } = useLanguage()
  const s = t.stories
  const [feature, ...side] = s.items

  return (
    <section id="stories" className="bg-cream px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto max-w-[1680px]">
        <SectionHead label={s.label} title={s.title} />
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal as="article" className="overflow-hidden rounded-[28px] bg-white">
            <img src={media[0].image} alt={feature.imageAlt} loading="lazy" className="h-72 w-full object-cover md:h-[420px]" />
            <div className="p-8 md:px-9 md:pb-9">
              <p className={`text-[13px] font-bold uppercase tracking-[0.12em] ${media[0].color}`}>{feature.category}</p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight text-ink md:text-[34px]">{feature.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{feature.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-green">
                {s.readMore} <ArrowRight className="size-[18px]" />
              </span>
            </div>
          </Reveal>
          <div className="grid gap-6">
            {side.map((story, i) => (
              <Reveal as="article" key={story.title} delay={(i + 1) * 0.1} className="flex flex-col overflow-hidden rounded-3xl bg-white sm:flex-row">
                <img src={media[i + 1].image} alt={story.imageAlt} loading="lazy" className="h-56 w-full shrink-0 object-cover sm:h-auto sm:w-[210px]" />
                <div className="p-7">
                  <p className={`text-[13px] font-bold uppercase tracking-[0.12em] ${media[i + 1].color}`}>{story.category}</p>
                  <h3 className="mt-2.5 text-2xl font-semibold leading-tight text-ink">{story.title}</h3>
                  <p className="mt-3 leading-relaxed text-body">{story.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
