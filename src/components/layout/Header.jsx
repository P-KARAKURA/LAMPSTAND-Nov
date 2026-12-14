import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'

export default function Header() {
  const { t, to, otherLang, switchPath } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/#programs', label: t.nav.programs },
    { path: '/#impact', label: t.nav.impact },
    { path: '/#stories', label: t.nav.stories },
    { path: '/contact', label: t.nav.contact },
  ]

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-forest/95 shadow-lg backdrop-blur' : 'bg-olive/55 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <Link
          to={to('/')}
          onClick={close}
          className="font-serif text-3xl font-bold tracking-wide text-white transition hover:scale-[1.03]"
        >
          Lamp<span className="text-gold">Stand</span>
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={to(link.path)}
                  className="font-medium text-white/90 transition hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={switchPath}
            hrefLang={otherLang}
            title={t.nav.switchLanguage}
            aria-label={t.nav.switchLanguage}
            onClick={close}
            className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-gold hover:text-gold"
          >
            {otherLang}
          </Link>
          <Link
            to={to('/contact')}
            className="hidden rounded-full bg-gold px-6 py-2.5 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#e2c050] sm:inline-flex"
          >
            {t.nav.join}
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-white lg:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={to(link.path)}
                    onClick={close}
                    className="block py-3 text-lg font-medium text-white/90 hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3 sm:hidden">
                <Link
                  to={to('/contact')}
                  onClick={close}
                  className="inline-flex rounded-full bg-gold px-6 py-2.5 font-semibold text-ink"
                >
                  {t.nav.join}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
