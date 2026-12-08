import Section from "./Section.jsx"

export default function Contact() {
  return (
    <Section id="contact" number="04" label="Contact" title="Let's Build Something Together">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p className="max-w-[50ch] text-[15px] text-dim">
          Open to backend developer roles, internships, or freelance
          collaborations. Feel free to reach out through any of the channels
          below — I usually reply within a day.
        </p>

        {/* Juga masih manual dulu, nanti di-.map() di Langkah 6 */}
        <div className="flex flex-col gap-3 md:w-[380px]">
          <a href="mailto:frandel696@gmail.com"
             className="flex flex-col rounded-[10px] border border-line bg-bg-soft px-5 py-4 transition hover:translate-x-1 hover:border-accent">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">Email</span>
            <span className="font-medium">frandel696@gmail.com</span>
          </a>
          <a href="https://www.linkedin.com/in/fran-dello-54431a25b" target="_blank" rel="noopener noreferrer"
             className="flex flex-col rounded-[10px] border border-line bg-bg-soft px-5 py-4 transition hover:translate-x-1 hover:border-accent">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">LinkedIn</span>
            <span className="font-medium">fran-dello</span>
          </a>
          <a href="https://github.com/vronyx" target="_blank" rel="noopener noreferrer"
             className="flex flex-col rounded-[10px] border border-line bg-bg-soft px-5 py-4 transition hover:translate-x-1 hover:border-accent">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">GitHub</span>
            <span className="font-medium">github.com/vronyx</span>
          </a>
          <a href="https://wa.me/6282112576724" target="_blank" rel="noopener noreferrer"
             className="flex flex-col rounded-[10px] border border-line bg-bg-soft px-5 py-4 transition hover:translate-x-1 hover:border-accent">
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">WhatsApp</span>
            <span className="font-medium">+62 821-1257-6724</span>
          </a>
        </div>
      </div>
    </Section>
  )
}