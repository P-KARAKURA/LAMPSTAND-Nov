import { Link } from 'react-router'
import { useLanguage } from '../i18n/context.js'

export default function NotFound() {
  const { t, to } = useLanguage()
  return (
    <section className="flex min-h-[80svh] items-center justify-center bg-paper px-5 pt-28 text-center">
      <div>
        <p className="font-serif text-7xl font-bold text-gold">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-ink">{t.notFound.title}</h1>
        <p className="mt-3 text-muted">{t.notFound.text}</p>
        <Link
          to={to('/')}
          className="mt-8 inline-flex rounded-full bg-green px-7 py-3.5 font-semibold text-white"
        >
          {t.notFound.back}
        </Link>
      </div>
    </section>
  )
}
