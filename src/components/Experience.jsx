import { useState } from 'react'
import Section from './Section'
import { experience } from '../data'
import { FiBriefcase, FiChevronDown } from 'react-icons/fi'

function ExperienceCard({ job, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="relative pl-8 sm:pl-10">
      {/* Timeline dot */}
      <span className="absolute top-6 left-0 flex h-4 w-4 -translate-x-1/2 items-center justify-center">
        <span className={`h-3 w-3 rounded-full border-2 ${job.current ? 'border-brand-400 bg-brand-400/40' : 'border-faint bg-card'}`} />
      </span>

      <div className="rounded-2xl border border-line bg-card/60 p-6 transition hover:border-brand-500/30">
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-start justify-between gap-4 text-left"
          aria-expanded={open}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-heading">{job.role}</h3>
              {job.current && (
                <span className="rounded-full bg-brand-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-accent-soft uppercase">
                  Current
                </span>
              )}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-body">
              <span className="flex items-center gap-1.5 font-medium text-accent">
                <FiBriefcase size={14} /> {job.company}
              </span>
              <span aria-hidden="true">·</span>
              <span>{job.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs">{job.period} · {job.type}</span>
            </p>
          </div>
          <FiChevronDown
            size={20}
            className={`mt-1 shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        <div
          className={`grid transition-all duration-300 ${open ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden">
            <ul className="space-y-2.5">
              {job.points.map((point, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-body">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500/60" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <Section id="experience" kicker="03 · Experience" title="Work experience">
      <div className="relative">
        {/* Timeline line */}
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-brand-500/50 via-line to-transparent" />
        <div className="space-y-6">
          {experience.map((job, i) => (
            <ExperienceCard key={job.company} job={job} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </Section>
  )
}