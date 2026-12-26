import Section from './Section'
import { skills } from '../data'
import { FiCloud, FiSettings, FiShare2, FiCode } from 'react-icons/fi'

const icons = {
  platform: FiCloud,
  script: FiSettings,
  api: FiShare2,
  code: FiCode,
}

export default function Skills() {
  return (
    <Section id="skills" kicker="02 · Skills" title="Core competencies & technical skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => {
          const Icon = icons[group.icon]
          return (
            <div
              key={group.category}
              className="group rounded-2xl border border-line bg-card/60 p-6 transition hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/5"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-accent transition group-hover:bg-brand-500/20">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-heading">{group.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-elevated/80 px-3 py-1.5 font-mono text-xs text-body transition hover:border-brand-500/40 hover:text-accent-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}