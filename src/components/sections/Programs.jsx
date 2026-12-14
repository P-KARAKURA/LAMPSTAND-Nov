import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import PillarTile from '../ui/PillarTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

export default function Programs() {
  const { t } = useLanguage()
  const p = t.programs

  return (
    <section id="programs" className="bg-white px-5 py-24 md:px-[8%] md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead label={p.label} title={p.title} aside={p.text} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.key} delay={i * 0.08}>
              <PillarTile pillar={pillar} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
