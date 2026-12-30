import { ArrowUpRight, Check, Copy, Download, Send } from 'lucide-react'
import { GithubIcon } from './icons'
import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'
import Magnetic from './Magnetic'
import SectionHead from './SectionHead'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const initial: Fields = { name: '', email: '', subject: '', message: '' }

function validate(values: Fields): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'That email address doesn’t look complete — check for an @ and a domain.'
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (!values.message.trim()) errors.message = 'Please write a message.'
  else if (values.message.trim().length < 10)
    errors.message = 'Please add a little more detail (at least 10 characters).'
  return errors
}

const inputClass = (hasError: boolean) =>
  `min-h-[52px] w-full rounded-md border bg-pine px-4 text-[0.98rem] text-bone placeholder:text-bone/40 transition-colors duration-300 ${
    hasError ? 'border-red-400' : 'border-bone/25 hover:border-bone/45 focus:border-signal'
  }`

export default function Contact() {
  const [values, setValues] = useState<Fields>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    setErrors((err) => ({ ...err, [key]: undefined }))
    setSubmitted(false)
  }

  /**
   * There is no form backend in this repo — the existing contact mechanism is
   * email. A valid submit composes a real mailto: with the visitor's subject
   * and message. Success is only claimed after that hand-off actually fires.
   */
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const subject = encodeURIComponent(values.subject.trim())
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const field = (
    key: keyof Fields,
    label: string,
    placeholder: string,
    rows?: number,
  ) => (
    <div>
      <label htmlFor={`contact-${key}`} className="pb-2 block text-[0.85rem] font-bold text-bone/85">
        {label}
      </label>
      {rows ? (
        <textarea
          id={`contact-${key}`}
          name={key}
          rows={rows}
          value={values[key]}
          onChange={set(key)}
          placeholder={placeholder}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
          className={`${inputClass(Boolean(errors[key]))} py-3 leading-relaxed`}
        />
      ) : (
        <input
          id={`contact-${key}`}
          name={key}
          type={key === 'email' ? 'email' : 'text'}
          autoComplete={key === 'name' ? 'name' : key === 'email' ? 'email' : undefined}
          value={values[key]}
          onChange={set(key)}
          placeholder={placeholder}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
          className={inputClass(Boolean(errors[key]))}
        />
      )}
      {errors[key] && (
        <p id={`contact-${key}-error`} className="pt-2 text-[0.82rem] font-semibold text-red-300">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="05"
        title={
          <>
            Let&rsquo;s build something <em className="font-light text-signal italic">real</em>
          </>
        }
        word="Contact"
        lede="Have a product idea, a RAG pipeline that needs grounding, or a role where an AI developer who ships would help? My inbox is open."
      />

      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-12 px-gutter pt-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <a
            href={`mailto:${profile.email}`}
            className="draw-link inline-flex max-w-full items-center gap-2.5 font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-medium [overflow-wrap:anywhere]"
          >
            {profile.email}
            <ArrowUpRight className="shrink-0 text-signal" size={26} aria-hidden="true" />
          </a>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-[0.88rem] font-bold transition-colors duration-300 ${
                copied
                  ? 'border-signal text-signal'
                  : 'border-bone/35 text-bone/85 hover:border-bone hover:text-bone'
              }`}
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? 'Email address copied' : ''}
            </span>
            <a
              href={profile.resumeHref}
              download="Rakul-R-Resume.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-bone px-5 text-[0.88rem] font-bold text-spruce transition-colors duration-300 hover:bg-signal"
            >
              <Download size={15} strokeWidth={2.2} aria-hidden="true" />
              Download résumé
            </a>
          </div>

          <ul className="mt-10 border-t border-bone/15 text-[0.95rem]">
            {profile.github && (
              <li className="flex min-h-[44px] items-center justify-between gap-4 border-b border-bone/15 py-4">
                <span className="font-bold text-bone/70">GitHub</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Rakul R on GitHub — 42 public repositories"
                  className="draw-link inline-flex items-center gap-2 font-semibold"
                >
                  <GithubIcon size={16} className="text-signal" />
                  @Raghul2k4
                </a>
              </li>
            )}
            <li className="flex min-h-[44px] items-center justify-between gap-4 border-b border-bone/15 py-4">
              <span className="font-bold text-bone/70">Phone</span>
              <a href={`tel:${profile.phoneHref}`} className="draw-link font-semibold">
                {profile.phoneDisplay}
              </a>
            </li>
            <li className="flex min-h-[44px] items-center justify-between gap-4 border-b border-bone/15 py-4">
              <span className="font-bold text-bone/70">Location</span>
              <span className="text-right font-semibold">{profile.location}</span>
            </li>
            <li className="flex min-h-[44px] items-center justify-between gap-4 border-b border-bone/15 py-4">
              <span className="font-bold text-bone/70">Currently</span>
              <span className="text-right font-semibold">
                {profile.current.title} @ {profile.current.company}
              </span>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field('name', 'Your name', 'Jane Cooper')}
            {field('email', 'Your email', 'jane@example.com')}
          </div>
          {field('subject', 'Subject', 'A project idea')}
          {field('message', 'Message', 'Tell me about the project, role, or question…', 5)}

          <div>
            <Magnetic strength={8}>
              <button
                type="submit"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-signal px-7 text-[0.95rem] font-bold text-spruce transition-[background-color] duration-300 hover:bg-bone"
              >
                <Send size={15} strokeWidth={2.2} aria-hidden="true" />
                Send via email
              </button>
            </Magnetic>
            <p className="pt-3 text-[0.8rem] text-bone/70">
              Opens your email app with the message addressed to {profile.email} — nothing is
              stored or tracked by this site.
            </p>
            {submitted && (
              <p aria-live="polite" className="pt-3 text-[0.9rem] font-semibold text-signal">
                Your email app should now be open with your message ready to send.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
