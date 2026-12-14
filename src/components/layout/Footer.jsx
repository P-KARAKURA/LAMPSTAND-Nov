import { useState } from 'react'
import { Link } from 'react-router'
import { pillars } from '../../data/pillars.js'
import { socials } from '../../data/socials.js'
import { useLanguage } from '../../i18n/context.js'
import { WEB3FORMS_KEY } from '../../data/forms.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from '../ui/BrandIcons.jsx'
import Logo from '../ui/Logo.jsx'

const YEAR = new Date().getFullYear()

const socialIcons = [
  { key: 'youtube', name: 'YouTube', icon: YouTubeIcon },
  { key: 'linkedin', name: 'LinkedIn', icon: LinkedInIcon },
  { key: 'whatsapp', name: 'WhatsApp', icon: WhatsAppIcon },
  { key: 'github', name: 'GitHub', icon: GitHubIcon },
]

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="block py-1.5 text-[15px] text-white/65 transition hover:text-gold">
      {children}
    </Link>
  )
}

// Newsletter sign-up: sends the address to the Lampstand inbox through Web3Forms.
function Newsletter() {
  const { t } = useLanguage()
  const n = t.footer.newsletter
  const [status, setStatus] = useState('idle')

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const email = new FormData(form).get('email')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'Lampstand newsletter sign-up', email, message: `Newsletter sign-up: ${email}` }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error('failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div>
      <h3 className="mb-3 font-serif text-lg font-semibold">{n.title}</h3>
      <p className="text-[15px] text-white/65">{n.text}</p>
      <form onSubmit={onSubmit} className="mt-4 flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 p-1.5">
        <input
          type="email"
          name="email"
          required
          placeholder={n.placeholder}
          aria-label={n.placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 text-[15px] text-white outline-none placeholder:text-white/45"
        />
        <button type="submit" disabled={status === 'sending'} className="rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-ink disabled:opacity-70">
          {n.button}
        </button>
      </form>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm">
        {status === 'success' && <span className="text-gold">{n.success}</span>}
        {status === 'error' && <span className="text-red-300">{n.error}</span>}
      </p>
    </div>
  )
}

export default function Footer() {
  const { t, to, otherLang, switchPath, lang } = useLanguage()
  const f = t.footer

  return (
    <footer className="bg-[#0b1710] px-5 pb-8 pt-20 text-white md:px-8 xl:px-12">
      <div className="mx-auto grid max-w-[1680px] gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.4fr]">
        <div>
          <Logo to={to('/')} />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">{f.description}</p>
          <div className="mt-6 flex gap-3">
            {socialIcons
              .filter(({ key }) => socials[key])
              .map(({ key, name, icon: Icon }) => {
                const href = socials[key]
                const external = href.startsWith('http')
                return (
                  <a
                    key={key}
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    aria-label={`${f.social} ${name}`}
                    className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-gold hover:text-ink"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                )
              })}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-serif text-lg font-semibold">{f.explore}</h3>
          <FooterLink to={to('/')}>{t.nav.home}</FooterLink>
          <FooterLink to={to('/about')}>{f.exploreLinks.about}</FooterLink>
          <FooterLink to={to('/#programs')}>{f.exploreLinks.pillars}</FooterLink>
          <FooterLink to={to('/#impact')}>{f.exploreLinks.impact}</FooterLink>
          <FooterLink to={to('/#stories')}>{f.exploreLinks.stories}</FooterLink>
          <FooterLink to={to('/#gallery')}>{f.exploreLinks.gallery}</FooterLink>
          <FooterLink to={to('/contact')}>{f.exploreLinks.contact}</FooterLink>
        </div>

        <div>
          <h3 className="mb-3 font-serif text-lg font-semibold">{f.pillars}</h3>
          {pillars.map(({ key, path, bg }) => (
            <Link key={key} to={to(path)} className="flex items-center gap-2.5 py-1.5 text-[15px] text-white/65 transition hover:text-gold">
              <span className={`size-2 rounded-full ${bg}`} aria-hidden="true" />
              {t.programs.cards[key].title}
            </Link>
          ))}
        </div>

        <Newsletter />
      </div>

      <div className="mx-auto flex max-w-[1680px] flex-col items-center justify-between gap-3 pt-7 text-sm text-white/50 md:flex-row">
        <p>
          &copy; {YEAR} Lampstand. {f.rights}
        </p>
        <p>
          {lang === 'en' ? <span className="text-white/80">English</span> : <Link to={switchPath} hrefLang={otherLang} className="hover:text-gold">English</Link>}
          {' · '}
          {lang === 'fr' ? <span className="text-white/80">Français</span> : <Link to={switchPath} hrefLang={otherLang} className="hover:text-gold">Français</Link>}
        </p>
        <p>{f.motto}</p>
      </div>
    </footer>
  )
}
