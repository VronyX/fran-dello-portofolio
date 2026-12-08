export default function Section({ id, number, label, title, children }) {
  return (
    <section
      id={id}
      className="mx-auto max-w-[1200px] scroll-mt-16 border-t border-line
                 px-6 py-16 md:px-12 md:py-24 lg:px-16"
    >
      <div className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">
        {number} — {label}
      </div>
      <h2 className="mb-8 text-3xl font-bold tracking-tight">{title}</h2>

      {children}
    </section>
  )
}