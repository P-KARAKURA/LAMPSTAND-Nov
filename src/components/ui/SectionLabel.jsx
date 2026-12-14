export default function SectionLabel({ icon: Icon, children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-gold ${className}`}
    >
      {Icon && <Icon className="size-4" aria-hidden="true" />}
      {children}
    </span>
  )
}
