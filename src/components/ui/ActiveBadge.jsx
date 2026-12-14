// White pill with a green dot, shown on pillars that are running now.
export default function ActiveBadge({ label }) {
  return (
    <span className="inline-flex h-8 items-center gap-2 rounded-full bg-white/95 px-3.5 text-[13px] font-bold text-ink">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2fb35a] opacity-60" />
        <span className="relative size-2 rounded-full bg-[#2fb35a]" />
      </span>
      {label}
    </span>
  )
}
