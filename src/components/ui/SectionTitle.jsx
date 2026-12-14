import SectionLabel from './SectionLabel.jsx'

export default function SectionTitle({ icon, label, title, text, dark = false }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <SectionLabel icon={icon}>{label}</SectionLabel>
      <h2
        className={`mt-4 text-3xl font-semibold leading-tight md:text-5xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>
          {text}
        </p>
      )}
    </div>
  )
}
