import { pillarByKey } from '../../data/pillars.js'
import Reveal from '../ui/Reveal.jsx'

// Three short principles (e.g. Express / Connect / Grow), as one joined grid like the home impact block.
export default function Principles({ items, pillar }) {
  const accent = pillar ? pillarByKey[pillar].textLight : 'text-gold'
  return (
    <section className="bg-forest px-5 py-20 text-white md:px-8 xl:px-12 md:py-20">
      <Reveal className="mx-auto grid max-w-[1680px] gap-px overflow-hidden rounded-3xl bg-white/12 md:grid-cols-3">
        {items.map((item, i) => (
          <div key={item.title} className="bg-forest-2 p-8 md:p-10">
            <span className={`block font-serif text-5xl font-semibold leading-none md:text-[60px] ${accent}`}>0{i + 1}</span>
            <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-white/65">{item.text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
