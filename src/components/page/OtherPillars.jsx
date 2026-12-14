import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'
import PillarTile from '../ui/PillarTile.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

// Photo tiles for the pillars other than the current one, at the bottom of each pillar page.
export default function OtherPillars({ current }) {
  const { t, lang } = useLanguage()
  const others = pillars.map((p, i) => ({ p, i })).filter(({ p }) => p.key !== current)
  return (
    <section className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <div className="mx-auto max-w-[1680px]">
        <SectionHead label={t.programs.label} title={pillarsContent[lang].common.otherPillars} />
        <div className="grid gap-6 md:grid-cols-3">
          {others.map(({ p, i }, n) => (
            <Reveal key={p.key} delay={n * 0.08}>
              <PillarTile pillar={p} index={i} short />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
