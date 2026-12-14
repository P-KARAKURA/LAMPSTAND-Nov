import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { socials } from '../../data/socials.js'
import { pillars } from '../../data/pillars.js'
import { useLanguage } from '../../i18n/context.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from '../ui/BrandIcons.jsx'

const YEAR = new Date().getFullYear()

const socialIcons = [
  { key: 'youtube', name: 'YouTube', icon: YouTubeIcon },
  { key: 'linkedin', name: 'LinkedIn', icon: LinkedInIcon },
  { key: 'whatsapp', name: 'WhatsApp', icon: WhatsAppIcon },
  { key: 'github', name: 'GitHub', icon: GitHubIcon },
]

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="block py-1.5 text-white/70 transition hover:translate-x-1 hover:text-gold">
      {children}
    </Link>
  )
}

export default function Footer() {
  const { t, to } = useLanguage()
  const f = t.footer

  return (
    <footer className="bg-forest-deep px-[8%] pb-6 pt-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr_1.3fr]">
        <div>
          <Link to={to('/')} className="font-serif text-3xl font-bold">
            Lamp<span className="text-gold">Stand</span>
          </Link>
          <p className="mt-4 font-medium text-gold">{f.tagline}</p>
          <p className="mt-3 leading-relaxed text-white/65">{f.description}</p>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">{f.explore}</h3>
          <FooterLink to={to('/about')}>{f.exploreLinks.about}</FooterLink>
          <FooterLink to={to('/#programs')}>{f.exploreLinks.programs}</FooterLink>
          <FooterLink to={to('/#impact')}>{f.exploreLinks.impact}</FooterLink>
          <FooterLink to={to('/#stories')}>{f.exploreLinks.stories}</FooterLink>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">{f.pillars}</h3>
          {pillars.map(({ key, path }) => (
            <FooterLink key={key} to={to(path)}>
              {t.programs.cards[key].title}
            </FooterLink>
          ))}
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">{f.involved}</h3>
          <FooterLink to={to('/#get-involved')}>{f.involvedLinks.partner}</FooterLink>
          <FooterLink to={to('/#tea-table')}>{f.involvedLinks.teaTable}</FooterLink>
          <FooterLink to={to('/#get-involved')}>{f.involvedLinks.join}</FooterLink>
          <FooterLink to={to('/contact')}>{f.involvedLinks.contact}</FooterLink>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-semibold">{f.connect}</h3>
          <p className="leading-relaxed text-white/65">{f.connectText}</p>
          <Link
            to={to('/contact')}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-gold hover:underline"
          >
            {f.getInTouch} <ArrowRight className="size-4" />
          </Link>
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
                    className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-gold hover:text-ink"
                  >
                    <Icon className="size-5" />
                  </a>
                )
              })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row">
        <p>
          &copy; {YEAR} Lampstand. {f.rights}
        </p>
        <p>{f.motto}</p>
      </div>
    </footer>
  )
}
