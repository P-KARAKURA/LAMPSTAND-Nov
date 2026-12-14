import { useState } from 'react'
import { CircleCheck, LoaderCircle, Mail, Send, TriangleAlert } from 'lucide-react'
import { contact } from '../../data/contact.js'
import { pillarByKey } from '../../data/pillars.js'
import { WEB3FORMS_KEY } from '../../data/forms.js'
import { socials } from '../../data/socials.js'
import { useLanguage } from '../../i18n/context.js'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'
import Reveal from '../ui/Reveal.jsx'

const field =
  'w-full rounded-[14px] border border-[#ddd5c4] bg-white px-[18px] text-[15px] text-ink outline-none transition placeholder:text-[#8b8f87] focus:border-green focus:ring-4 focus:ring-green/15'

// Contact rows for the dark panel: WhatsApp and email. Values live in data/contact.js.
export function ContactDetails() {
  const { t } = useLanguage()
  const c = t.contact
  return (
    <div className="mt-8 space-y-6">
      {socials.whatsapp && (
        <a href={socials.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white/10 text-[#25d366] transition group-hover:bg-[#25d366] group-hover:text-white">
            <WhatsAppIcon className="size-6" />
          </span>
          <span>
            <small className="block text-[13px] text-white/55">{c.whatsappLabel}</small>
            <span className="font-semibold">{contact.whatsappDisplay}</span>
            <span className="ml-2 text-sm text-gold group-hover:underline">{c.whatsappCta}</span>
          </span>
        </a>
      )}
      {contact.email && (
        <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white/10 text-gold transition group-hover:bg-gold group-hover:text-ink">
            <Mail className="size-6" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <small className="block text-[13px] text-white/55">{c.emailLabel}</small>
            <span className="break-all font-semibold group-hover:underline">{contact.email}</span>
          </span>
        </a>
      )}
    </div>
  )
}

export function ContactForm({ className = '' }) {
  const { t, lang } = useLanguage()
  const c = t.contact
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [interest, setInterest] = useState(c.interests[0].value)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const data = Object.fromEntries(new FormData(form))
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_KEY,
          from_name: 'Lampstand Website Visitor',
          subject: `Lampstand website: ${data.interest_area}`,
          language: lang,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.message || 'Request failed')
      form.reset()
      setInterest(c.interests[0].value)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`grid content-start gap-5 bg-cream p-7 md:p-14 ${className}`}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">{c.nameLabel}</span>
          <input className={`${field} h-14`} type="text" name="name" placeholder={c.name} autoComplete="name" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">{c.emailLabel}</span>
          <input className={`${field} h-14`} type="email" name="email" placeholder={c.email} autoComplete="email" required />
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">{c.interest}</legend>
        <div className="flex flex-wrap gap-2.5">
          {c.interests.map((option) => {
            const on = interest === option.value
            const dot = option.pillar ? pillarByKey[option.pillar].bg : 'bg-gold'
            return (
              <label
                key={option.value}
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-green/25 ${
                  on ? 'border-forest bg-forest text-white' : 'border-[#d6ccb8] bg-white text-ink hover:border-forest'
                }`}
              >
                <input
                  type="radio"
                  name="interest_area"
                  value={option.value}
                  checked={on}
                  onChange={() => setInterest(option.value)}
                  className="sr-only"
                />
                <span className={`size-2.5 rounded-full ${dot}`} aria-hidden="true" />
                {option.label}
              </label>
            )
          })}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-ink">{c.messageLabel}</span>
        <textarea className={`${field} min-h-[150px] resize-y py-4`} name="message" rows={5} placeholder={c.message} required />
      </label>

      {/* Honeypot: real visitors never see or fill this */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-green px-7 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a] disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              <LoaderCircle className="size-5 animate-spin" /> {c.sending}
            </>
          ) : (
            <>
              {c.submit} <Send className="size-[18px]" />
            </>
          )}
        </button>
        <div aria-live="polite">
          {status === 'success' && (
            <p className="flex items-center gap-2 font-medium text-green">
              <CircleCheck className="size-5" /> {c.success}
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 font-medium text-red-700">
              <TriangleAlert className="size-5" /> {c.error}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact

  return (
    <section id="contact" className="bg-white px-5 py-16 md:px-8 xl:px-12 md:py-20">
      <Reveal className="mx-auto grid max-w-[1680px] overflow-hidden rounded-[28px] lg:grid-cols-[480px_1fr]">
        <div className="bg-forest p-8 text-white md:px-12 md:py-14">
          <Eyebrow className="text-gold">{c.label}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.12] md:text-[44px]">{c.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/75">{c.text}</p>
          <ContactDetails />
        </div>
        <ContactForm />
      </Reveal>
    </section>
  )
}
