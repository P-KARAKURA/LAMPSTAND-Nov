import { Link } from 'react-router'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { useLanguage } from '../i18n/context.js'
import SectionLabel from '../components/ui/SectionLabel.jsx'

// Placeholder for pages that still need porting from LAMPSTAND-OFFICIAL.
// pillarKey picks the title from the Programs copy; omit it for the About page.
export default function ComingSoon({ pillarKey }) {
  const { t, to } = useLanguage()
  const title = pillarKey ? t.programs.cards[pillarKey].title : t.nav.about
  const tagline = pillarKey ? t.programs.cards[pillarKey].tagline : t.about.title

  return (
    <section className="flex min-h-[80svh] items-center bg-forest px-5 pb-20 pt-36 text-white md:px-[8%]">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel icon={Sparkles}>{t.comingSoon.label}</SectionLabel>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
        <p className="mt-4 font-serif text-xl text-gold">{tagline}</p>
        <p className="mt-6 text-lg leading-relaxed text-white/75">{t.comingSoon.text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to={to('/')}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white px-7 py-3.5 font-semibold transition hover:bg-white hover:text-ink"
          >
            <ArrowLeft className="size-4" /> {t.comingSoon.back}
          </Link>
          <Link
            to={to('/#contact')}
            className="inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-[#e2c050]"
          >
            {t.comingSoon.contact}
          </Link>
        </div>
      </div>
    </section>
  )
}
