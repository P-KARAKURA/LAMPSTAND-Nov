import { ArrowRight, Globe, Megaphone, Newspaper, Sprout } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'
import story1 from '../../assets/images/story-1.jpg'
import story2 from '../../assets/images/story-2.jpg'
import story3 from '../../assets/images/story-3.jpg'

const media = [
  { image: story1, icon: Globe },
  { image: story2, icon: Megaphone },
  { image: story3, icon: Sprout },
]

export default function Stories() {
  const { t } = useLanguage()
  const s = t.stories

  return (
    <section id="stories" className="bg-white px-5 py-24 md:px-[8%] md:py-32">
      <Reveal>
        <SectionTitle icon={Newspaper} label={s.label} title={s.title} text={s.text} />
      </Reveal>

      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        {s.items.map((story, i) => {
          const { image, icon: Icon } = media[i]
          return (
            <Reveal key={story.title} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-3xl bg-paper shadow-sm transition hover:-translate-y-2 hover:shadow-2xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image}
                    alt={story.imageAlt}
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-green">
                    <Icon className="size-4" aria-hidden="true" /> {story.category}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-ink">{story.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{story.text}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-green hover:gap-3"
                  >
                    {s.readMore} <ArrowRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
