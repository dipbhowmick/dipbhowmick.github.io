import Section from './Section'
import { certifications, education, awards } from '../data'
import { FiAward, FiBookOpen, FiStar } from 'react-icons/fi'

export default function Credentials() {
  return (
    <Section id="credentials" kicker="04 · Credentials" title="Certifications, education & awards">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Certifications */}
        <div className="rounded-2xl border border-line bg-card/60 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-accent">
              <FiAward size={20} />
            </div>
            <h3 className="text-lg font-semibold text-heading">Certifications</h3>
          </div>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="rounded-xl border border-line bg-elevated/60 p-4">
                <p className="text-sm font-semibold text-heading">{c.name}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {c.issuer} · {c.year}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Education */}
        <div className="rounded-2xl border border-line bg-card/60 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-accent">
              <FiBookOpen size={20} />
            </div>
            <h3 className="text-lg font-semibold text-heading">Education</h3>
          </div>
          <div className="rounded-xl border border-line bg-elevated/60 p-4">
            <p className="text-sm font-semibold text-heading">{education.degree}</p>
            <p className="mt-1 text-sm text-body">
              {education.school} — {education.location}
            </p>
            <p className="mt-2 font-mono text-xs text-muted">
              {education.period} · GPA: <span className="text-accent-soft">{education.gpa}</span>
            </p>
          </div>
        </div>

        {/* Awards */}
        <div className="rounded-2xl border border-line bg-card/60 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-accent">
              <FiStar size={20} />
            </div>
            <h3 className="text-lg font-semibold text-heading">Awards & Honors</h3>
          </div>
          <ul className="space-y-4">
            {awards.map((a) => (
              <li key={a.title} className="rounded-xl border border-line bg-elevated/60 p-4">
                <p className="flex items-center justify-between gap-2 text-sm font-semibold text-heading">
                  {a.title}
                  <span className="font-mono text-xs font-normal text-muted">{a.year}</span>
                </p>
                <p className="mt-1 text-xs text-body">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}