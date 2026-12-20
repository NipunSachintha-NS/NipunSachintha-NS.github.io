import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { FaCopy, FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa6'
import { profile } from '../../data/profile'
import { buildMailto, sendToEndpoint, validateMessage, type ContactMessage } from '../../lib/contact'
import { cn } from '../../lib/cn'
import { buttonStyles } from '../../lib/styles'
import { useToast } from '../../lib/toast-context'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const emptyForm: ContactMessage = { name: '', email: '', subject: '', message: '' }
type Status = 'idle' | 'sending' | 'sent'

export function Contact() {
  const { notify } = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify('Email address copied to clipboard')
    } catch {
      notify(`Couldn't copy — my email is ${profile.email}`, 'info')
    }
  }

  const channels = [
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/nipun-sachintha-4007532b4',
      href: profile.linkedin,
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'NipunSachintha-NS',
      href: profile.github,
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="Get in touch"
            title="Contact"
            highlight="Me"
            description="Have a question, an opportunity or a project in mind? Send a message or reach me directly."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-4">
            <div className="rounded-2xl border border-white/5 bg-panel p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-main/10 text-xl text-main">
                  <FaEnvelope aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-widest text-white/50 uppercase">Email</p>
                  <a href={`mailto:${profile.email}`} className="mt-1 block font-bold break-all hover:text-main">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-main hover:text-main"
                >
                  <FaCopy aria-hidden />
                </button>
              </div>
            </div>

            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-panel p-5 transition hover:border-main/60"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-main/10 text-xl text-main transition group-hover:bg-main group-hover:text-night">
                  <Icon aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-white/50 uppercase">{label}</span>
                  <span className="mt-1 block font-bold break-all group-hover:text-main">{value}</span>
                </span>
              </a>
            ))}

            <a href={profile.cvUrl} download className={cn(buttonStyles.outline, 'w-full')}>
              <FaDownload aria-hidden className="text-sm" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const { notify } = useToast()
  const [form, setForm] = useState<ContactMessage>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactMessage, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const update = (field: keyof ContactMessage) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'sent') setStatus('idle')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateMessage(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const firstInvalid = (Object.keys(found) as Array<keyof ContactMessage>)[0]
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    if (honeypot) return // bots fill hidden fields; quietly ignore

    // No form backend configured: hand the message to the visitor's email app.
    if (!profile.contactFormEndpoint) {
      window.location.href = buildMailto(profile.email, form)
      notify('Opening your email app with the message ready to send', 'info')
      return
    }

    setStatus('sending')
    try {
      await sendToEndpoint(profile.contactFormEndpoint, form)
      setStatus('sent')
      setForm(emptyForm)
      notify("Thanks! Your message has been sent — I'll be in touch soon.")
    } catch {
      setStatus('idle')
      notify(`Sorry, something went wrong. Please email me at ${profile.email}`, 'error')
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="rounded-2xl border border-white/5 bg-panel p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClass(errors.name)}
            placeholder="Your name"
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClass(errors.email)}
            placeholder="you@example.com"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="subject" label="Subject" optional>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={update('subject')}
            className={inputClass()}
            placeholder="What's this about?"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message" error={errors.message}>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={update('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={cn(inputClass(errors.message), 'resize-y')}
            placeholder="Tell me a little about your project or opportunity…"
          />
        </Field>
      </div>

      {/* Honeypot field — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this field empty
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className={buttonStyles.primary}>
          <FaPaperPlane aria-hidden className="text-sm" />
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'sent' && (
          <p role="status" className="text-sm font-semibold text-emerald-300">
            Message sent — thank you!
          </p>
        )}
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-bold text-white/85">
        {label}
        {optional && <span className="font-semibold text-white/60"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

function inputClass(error?: string) {
  return cn(
    'w-full rounded-lg border bg-night px-4 py-3 text-base text-white placeholder:text-white/35 transition focus:outline-none focus:ring-2 focus:ring-main/60',
    error ? 'border-rose-400/70' : 'border-white/10 focus:border-main',
  )
}
