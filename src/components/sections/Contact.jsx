import { useState } from 'react'
import { CircleCheck, LoaderCircle, Mail, Send, TriangleAlert } from 'lucide-react'
import { useLanguage } from '../../i18n/context.js'
import Reveal from '../ui/Reveal.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

// Web3Forms access key from the current site. It is a public key by design
// (it only lets the form send to Lampstand's inbox). Override with VITE_WEB3FORMS_KEY.
const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'ad47d394-2473-4fcf-a515-ffc286f2abf7'

const field =
  'w-full rounded-xl border border-[#d6ddd8] bg-white px-5 py-4 text-ink outline-none transition placeholder:text-[#8a918c] focus:border-green focus:ring-4 focus:ring-green/15'

export default function Contact() {
  const { t, lang } = useLanguage()
  const c = t.contact
  const [status, setStatus] = useState('idle') // idle | sending | success | error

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
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-white px-5 py-24 md:px-[8%] md:py-32">
      <Reveal>
        <SectionTitle icon={Mail} label={c.label} title={c.title} text={c.text} />
      </Reveal>

      <Reveal className="mx-auto max-w-3xl">
        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-3xl bg-paper p-6 shadow-sm md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <input className={field} type="text" name="name" placeholder={c.name} aria-label={c.name} required />
            <input className={field} type="email" name="email" placeholder={c.email} aria-label={c.email} required />
          </div>

          <select className={field} name="interest_area" defaultValue="" aria-label={c.interest} required>
            <option value="" disabled>
              {c.interest}
            </option>
            {c.interests.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <textarea
            className={`${field} resize-y`}
            name="message"
            rows={5}
            placeholder={c.message}
            aria-label={c.message}
            required
          />

          {/* Honeypot: real visitors never see or fill this */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-green px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#164d1a] disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'sending' ? (
              <>
                <LoaderCircle className="size-5 animate-spin" /> {c.sending}
              </>
            ) : (
              <>
                <Send className="size-5" /> {c.submit}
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
        </form>
      </Reveal>
    </section>
  )
}
