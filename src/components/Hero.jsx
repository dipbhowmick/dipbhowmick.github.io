import { useEffect, useState } from 'react'
import { FiLinkedin, FiMail, FiMapPin, FiPhone, FiArrowDown } from 'react-icons/fi'
import { profile } from '../data'

const roles = ['ServiceNow Developer', 'CSA & CAD Certified', 'ITSM & Integration Specialist', 'Automation Engineer']

function useTypewriter(words, speed = 80, pause = 1800) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24 pb-16">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 font-mono text-xs font-medium text-accent-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400"></span>
            </span>
            Available for opportunities
          </p>
        </div>

        <h1 className="animate-fade-up text-5xl font-extrabold tracking-tight text-heading sm:text-6xl lg:text-7xl" style={{ animationDelay: '0.1s' }}>
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
            {profile.name}
          </span>
        </h1>

        <div className="animate-fade-up mt-4 font-mono text-xl text-body sm:text-2xl" style={{ animationDelay: '0.2s' }}>
          <span className="text-accent">&gt;&nbsp;</span>
          {typed}
          <span className="cursor-blink text-accent">|</span>
        </div>

        <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg" style={{ animationDelay: '0.3s' }}>
          {profile.summary}
        </p>

        <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-8 gap-y-3" style={{ animationDelay: '0.4s' }}>
          <a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-body transition hover:text-accent"
          >
            <FiPhone size={18} className="text-accent" />
            {profile.phone}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-body transition hover:text-accent"
          >
            <FiMail size={18} className="text-accent" />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-body transition hover:text-accent"
          >
            <FiLinkedin size={18} className="text-accent" />
            dip-bhowmick-54a798191
          </a>
        </div>

        <p className="animate-fade-up mt-8 inline-flex items-center gap-2 text-sm text-muted" style={{ animationDelay: '0.5s' }}>
          <FiMapPin className="text-accent" /> {profile.location}
        </p>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
          <a href="#about" aria-label="Scroll to about section" className="animate-bounce text-muted transition hover:text-accent">
            <FiArrowDown size={22} />
          </a>
        </div>
      </div>
    </section>
  )
}