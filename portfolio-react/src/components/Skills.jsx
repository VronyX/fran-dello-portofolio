import Section from "./Section.jsx"
import { skills } from "../data/skills.js"

export default function Skills() {
  return (
    <Section id="skills" number="03" label="Skills" title="Tech I Work With">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border
                       border-line bg-bg-soft px-4 py-6 text-center transition
                       hover:-translate-y-[3px] hover:border-accent-dim"
          >
            {/* Kalau punya ikon → tampilkan gambar + nama. Kalau tidak → nama berwarna + subtitle */}
            {skill.icon ? (
              <>
                <img src={skill.icon} alt="" className="size-10" />
                <span className="font-mono text-xs text-dim">{skill.name}</span>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-accent">{skill.name}</span>
                <span className="font-mono text-xs text-dim">{skill.subtitle}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}