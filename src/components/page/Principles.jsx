import Reveal from '../ui/Reveal.jsx'

// Three short principles (e.g. Express / Connect / Grow), numbered.
export default function Principles({ items, dark = true }) {
  return (
    <section className={`px-5 py-20 md:px-[8%] ${dark ? 'bg-forest text-white' : 'bg-white'}`}>
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div
              className={`h-full rounded-3xl p-8 ${dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-paper'}`}
            >
              <span className="font-serif text-5xl font-bold text-gold">0{i + 1}</span>
              <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
              <p className={`mt-3 leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
