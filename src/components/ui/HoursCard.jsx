import { Link } from 'react-router'
import { ArrowRight, MessagesSquare } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import pillarsContent from '../../i18n/pages/pillars.js'

// HABLOCLASS opening hours on a cream card. Used on the home page and the HABLOCLASS page.
export default function HoursCard({ title, sub, className = '' }) {
  const { to, lang } = useLanguage()
  const { hours } = pillarsContent[lang].habloclass
  return (
    <div className={`rounded-[28px] bg-cream p-8 md:px-12 md:py-11 ${className}`}>
      <div className="flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-hablo text-ink">
          <MessagesSquare className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-2xl font-semibold text-ink md:text-[30px]">{title}</h3>
          {sub && <p className="mt-0.5 text-[15px] text-body">{sub}</p>}
        </div>
      </div>
      <ul className="mt-5">
        {hours.slots.map((slot) => (
          <li key={slot.days} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e3d9c4] py-5 last:border-0">
            <span className="text-lg font-semibold text-ink">
              {slot.days}
              <small className="mt-0.5 block text-[13px] font-medium text-body">{slot.note}</small>
            </span>
            <strong className="font-serif text-2xl font-semibold text-ink md:text-[30px]">{slot.time}</strong>
          </li>
        ))}
      </ul>
      <Link to={to('/contact')} className="mt-5 inline-flex h-14 items-center gap-2.5 rounded-full bg-green px-7 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a]">
        {hours.cta} <ArrowRight className="size-[18px]" />
      </Link>
    </div>
  )
}
