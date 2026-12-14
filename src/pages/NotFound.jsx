import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { LampMark } from '../components/ui/Logo.jsx'
import { pillars } from '../data/pillars.js'
import { useLanguage } from '../i18n/context.js'

export default function NotFound() {
  const { t, to } = useLanguage()
  return (
    <section className="flex min-h-[86svh] items-center justify-center bg-cream px-5 pb-20 pt-44 text-center">
      <div className="max-w-2xl">
        <LampMark className="mx-auto size-20" />
        <p className="mt-8 font-serif text-8xl font-semibold leading-none text-gold">404</p>
        <h1 className="mt-5 text-4xl font-semibold text-ink">{t.notFound.title}</h1>
        <p className="mt-3 text-[17px] text-body">{t.notFound.text}</p>
        <Link to={to('/')} className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-green px-7 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a]">
          {t.notFound.back} <ArrowRight className="size-[18px]" />
        </Link>
        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {pillars.map(({ key, path, bg }) => (
            <Link key={key} to={to(path)} className="inline-flex h-10 items-center gap-2 rounded-full border border-[#d6ccb8] bg-white px-4 text-sm font-medium text-ink transition hover:border-forest">
              <span className={`size-2.5 rounded-full ${bg}`} aria-hidden="true" /> {t.programs.cards[key].title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
