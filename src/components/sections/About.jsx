import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Eyebrow from '../ui/Eyebrow.jsx'
import Reveal from '../ui/Reveal.jsx'
import aboutImage from '../../assets/images/about.jpg'
import aboutImage2 from '../../assets/images/home/about-2.jpg'

export default function About() {
  const { t, to } = useLanguage()
  const a = t.about

  return (
    <section id="about" className="bg-cream px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1680px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <Eyebrow>{a.label}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] text-ink md:text-[52px]">{a.title}</h2>
          <p className="mt-7 text-xl leading-relaxed text-ink">{a.lead}</p>
          <p className="mt-4 text-[17px] leading-relaxed text-body">{a.body}</p>
          <Link to={to('/about')} className="mt-9 inline-flex h-14 items-center gap-2.5 rounded-full bg-green px-7 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a]">
            {a.cta} <ArrowRight className="size-[18px]" />
          </Link>
        </Reveal>

        <Reveal className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[600px]">
          <img src={aboutImage} alt={a.imageAlt} loading="lazy" className="absolute right-0 top-0 h-[78%] w-[80%] rounded-[28px] object-cover sm:h-[500px]" />
          <img src={aboutImage2} alt="" loading="lazy" className="absolute bottom-0 left-0 h-[45%] w-[46%] rounded-3xl border-8 border-cream object-cover sm:h-[300px]" />
          <div className="absolute left-0 top-10 w-52 rounded-[20px] bg-forest px-6 py-5 text-white shadow-xl sm:left-10 sm:top-16">
            <strong className="block font-serif text-4xl font-semibold text-gold">{a.badgeYear}</strong>
            <span className="text-sm leading-snug text-white/80">{a.badgeText}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
