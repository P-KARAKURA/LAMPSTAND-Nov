import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import ridge from '../../assets/images/somewhere/ridge.jpg'

export default function QuoteBand() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden px-5 py-20 md:px-8 xl:px-12 md:py-20">
      <img src={ridge} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-[#0a160e]/60" />
      <Reveal as="figure" className="relative mx-auto max-w-4xl text-center text-white">
        <span className="block font-serif text-8xl leading-[0.6] text-gold" aria-hidden="true">“</span>
        <blockquote className="mt-5 font-serif text-3xl italic leading-snug md:text-[40px] md:leading-[1.3]">{t.quote.text}</blockquote>
        <figcaption className="mt-7 text-sm uppercase tracking-[0.16em] text-white/75">{t.quote.cite}</figcaption>
      </Reveal>
    </section>
  )
}
