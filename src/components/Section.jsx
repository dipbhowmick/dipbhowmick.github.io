export function SectionHeading({ kicker, title }) {
  return (
    <div className="mb-12">
      <p className="mb-2 font-mono text-sm font-medium tracking-widest text-accent uppercase">
        {kicker}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-accent" />
    </div>
  )
}

export default function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker={kicker} title={title} />
        {children}
      </div>
    </section>
  )
}