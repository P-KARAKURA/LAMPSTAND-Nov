import Eyebrow from './Eyebrow.jsx'
import Reveal from './Reveal.jsx'

// Section heading row: eyebrow + title on the left, text or a link on the right.
export default function SectionHead({ label, title, aside, labelClass, dark = false }) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-14 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        <Eyebrow className={labelClass || (dark ? 'text-gold' : 'text-green')}>{label}</Eyebrow>
        <h2 className={`mt-5 text-4xl font-semibold leading-[1.1] md:text-[52px] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </div>
      {aside && <div className={`max-w-md text-[17px] leading-relaxed ${dark ? 'text-white/75' : 'text-body'}`}>{aside}</div>}
    </Reveal>
  )
}
