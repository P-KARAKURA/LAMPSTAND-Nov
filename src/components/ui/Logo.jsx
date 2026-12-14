import { Link } from 'react-router'

// Lamp mark: a flame above a lamp bowl and stand.
export function LampMark({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <rect width="40" height="40" rx="11" fill="#1b5e20" />
      <path d="M20 7c3.6 4.3 4.8 7 4.8 9.3a4.8 4.8 0 0 1-9.6 0C15.2 14 16.4 11.3 20 7Z" fill="#d4af37" />
      <path d="M20 12.5c1.4 1.8 1.9 3 1.9 4a1.9 1.9 0 0 1-3.8 0c0-1 .5-2.2 1.9-4Z" fill="#fff3c4" />
      <path d="M10 23h20a10 5 0 0 1-20 0Z" fill="#fff" />
      <rect x="18.5" y="27.5" width="3" height="4" fill="#fff" />
      <rect x="14" y="31" width="12" height="2.6" rx="1.3" fill="#fff" />
    </svg>
  )
}

export default function Logo({ to, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-3 font-serif text-[26px] font-bold text-white" aria-label="Lampstand">
      <LampMark />
      <span>
        Lamp<span className="text-gold">Stand</span>
      </span>
    </Link>
  )
}
