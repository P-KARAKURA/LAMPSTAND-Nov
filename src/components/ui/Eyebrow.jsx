// Small uppercase label with a leading rule, used above section headings.
export default function Eyebrow({ children, className = 'text-green' }) {
  return (
    <span className={`flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] ${className}`}>
      <span className="h-0.5 w-7 bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}
