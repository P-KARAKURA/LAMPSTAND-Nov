import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'

// Closing band over a photo, in the style of the home page quote band. text: a string or a list of paragraphs.
export default function CtaBand({ image, label, title, text, quote, cta, path = '/contact' }) {
  const { to } = useLanguage()
  return (
    <section className="relative overflow-hidden px-5 py-20 md:px-8 xl:px-12 md:py-20">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-[#0a160e]/70" />
      <Reveal className="relative mx-auto max-w-4xl text-center text-white">
        {label && <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-gold">{label}</p>}
        <h2 className="mt-5 text-4xl font-semibold leading-[1.1] md:text-[52px]">{title}</h2>
        {[].concat(text || []).map((p) => (
          <p key={p} className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-white/80">{p}</p>
        ))}
        {quote && <p className="mx-auto mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-gold md:text-3xl">{quote}</p>}
        {cta && (
          <Link to={to(path)} className="mt-10 inline-flex h-14 items-center gap-2.5 rounded-full bg-gold px-7 font-semibold text-ink transition hover:-translate-y-0.5">
            {cta} <ArrowRight className="size-[18px]" />
          </Link>
        )}
      </Reveal>
    </section>
  )
}
