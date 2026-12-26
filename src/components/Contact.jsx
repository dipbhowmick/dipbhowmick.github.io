import { useRef, useState } from 'react'
import { FiMail, FiMapPin, FiPhone, FiLinkedin, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'
import { profile } from '../data'

const WEB3FORMS_ACCESS_KEY = '21da521d-f946-4a1f-abfc-8b819f7a15da'

const contactItems = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: FiMapPin, label: 'Location', value: profile.location },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'dip-bhowmick-54a798191', href: profile.linkedin },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const formData = new FormData(formRef.current)
      formData.append('access_key', WEB3FORMS_ACCESS_KEY)
      formData.append('subject', `Portfolio contact from ${formData.get('name')}`)
      formData.append('from_name', 'dipbhowmick.com portfolio')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        setStatus('success')
        formRef.current.reset()
        setTimeout(() => setStatus('idle'), 6000)
      } else {
        setErrorMsg(data.message || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="mb-2 font-mono text-sm font-medium tracking-widest text-accent uppercase">
            05 · Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Let&apos;s build something together
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-accent" />
          <p className="mt-4 max-w-xl text-body">
            Have a role, project, or idea in mind? My inbox is always open — I&apos;ll get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <div className="space-y-4 lg:col-span-2">
            {contactItems.map((item) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-center gap-4 rounded-2xl border border-line bg-card/60 p-5 transition hover:border-brand-500/30">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-accent">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wide text-muted uppercase">{item.label}</p>
                    <p className="truncate text-sm font-medium text-heading">{item.value}</p>
                  </div>
                </div>
              )
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              )
            })}
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-card/60 p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-body">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-heading placeholder-faint transition outline-none focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-body">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-heading placeholder-faint transition outline-none focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-body">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-heading placeholder-faint transition outline-none focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-page shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>Sending...</>
                ) : (
                  <>
                    <FiSend size={18} /> Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="inline-flex items-center gap-2 text-sm font-medium text-accent" role="status">
                  <FiCheck size={16} /> Thanks! Your message has been sent. I&apos;ll reply soon.
                </p>
              )}
              {status === 'error' && (
                <p className="inline-flex items-center gap-2 text-sm font-medium text-red-500" role="alert">
                  <FiAlertCircle size={16} /> {errorMsg}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}