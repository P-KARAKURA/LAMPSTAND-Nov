// Section label in the home page style: a short rule, then uppercase text.
// The icon prop is accepted for older call sites but no longer drawn.
// eslint-disable-next-line no-unused-vars
export default function SectionLabel({ icon, children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-gold ${className}`}>
      <span className="h-0.5 w-7 shrink-0 bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}
