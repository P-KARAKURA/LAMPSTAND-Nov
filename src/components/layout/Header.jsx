import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, PartyPopper, X } from 'lucide-react'
import { isUpcoming, santaCamp } from '../../data/events.js'
import { useLanguage } from '../../i18n/context.js'
import Logo from '../ui/Logo.jsx'

// Pages that open with a dark photo hero. On any other page (contact, 404) the header is solid from the top.
const photoHeroPaths = ['/', '/about', '/habloclass', '/somewhere-in-africa', '/creative-arts', '/tea-table', '/gallery']

function LanguageSwitch({ onPick }) {
  const { t, lang, otherLang, switchPath } = useLanguage()
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-0.5 rounded-full border border-white/35 p-1">
      {['en', 'fr'].map((code) =>
        code === lang ? (
          <span key={code} aria-current="true" className="rounded-full bg-white px-2.5 py-1 text-xs font-bold uppercase text-ink">
            {code}
          </span>
        ) : (
          <Link
            key={code}
            to={switchPath}
            hrefLang={otherLang}
            onClick={onPick}
            className="rounded-full px-2.5 py-1 text-xs font-bold uppercase text-white/75 hover:text-white"
          >
            {code}
          </Link>
        ),
      )}
    </div>
  )
}

export default function Header() {
  const { t, to } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const showBanner = isUpcoming(santaCamp)
  const { pathname } = useLocation()
  const basePath = pathname.replace(/^\/fr(?=\/|$)/, '').replace(/\/+$/, '') || '/'
  const solid = scrolled || open || !photoHeroPaths.includes(basePath)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/#programs', label: t.nav.pillars },
    { path: '/#impact', label: t.nav.impact },
    { path: '/#stories', label: t.nav.stories },
    { path: '/gallery', label: t.nav.gallery },
    { path: '/contact', label: t.nav.contact },
  ]
  const close = () => setOpen(false)
  // Clicking the link of the page you are on (e.g. Home on the home page) goes back to the top.
  const onLinkClick = (link) => {
    close()
    if (link.path === basePath) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {showBanner && (
        <div className="bg-[#b3261e] px-4 py-2.5 text-center text-sm text-white">
          <PartyPopper className="mr-2 inline size-4 align-[-3px]" aria-hidden="true" />
          <strong className="font-bold">{t.banner.title}</strong>
          <span className="hidden sm:inline"> · {t.banner.text}</span>{' '}
          <Link to={to(santaCamp.path)} className="ml-1 font-bold underline underline-offset-2">
            {t.banner.link}
          </Link>
        </div>
      )}

      <div className={`transition-colors duration-300 ${solid ? 'bg-forest/95 shadow-lg backdrop-blur' : 'bg-gradient-to-b from-black/40 to-transparent'}`}>
        {/* Full width: logo on the far left, Join Us on the far right, menu centred between them */}
        <div className="flex w-full items-center justify-between gap-6 px-5 py-4 md:px-8 xl:px-12">
          <div className="flex flex-1 justify-start">
            <Logo to={to('/')} onClick={close} />
          </div>

          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={to(link.path)}
                    onClick={() => onLinkClick(link)}
                    aria-current={link.path === basePath ? 'page' : undefined}
                    className={`text-[15px] font-medium transition hover:text-gold ${link.path === basePath ? 'text-gold' : 'text-white/90'}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-3">
            <LanguageSwitch onPick={close} />
            <Link
              to={to('/contact')}
              className="hidden rounded-full bg-gold px-6 py-2.5 text-[15px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#e2c050] sm:inline-flex"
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
                      onClick={() => onLinkClick(link)}
                      aria-current={link.path === basePath ? 'page' : undefined}
                      className={`block py-3 text-lg font-medium hover:text-gold ${link.path === basePath ? 'text-gold' : 'text-white/90'}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-3 sm:hidden">
                  <Link to={to('/contact')} onClick={close} className="inline-flex rounded-full bg-gold px-6 py-2.5 font-semibold text-ink">
                    {t.nav.join}
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
