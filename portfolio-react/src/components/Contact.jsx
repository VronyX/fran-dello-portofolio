import { contacts } from "../data/profile.js";
import Section from "./Section.jsx";

export default function Contact() {
  return (
    <Section
      id="contact"
      number="04"
      label="Contact"
      title="Let's Build Something Together"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p className="max-w-[50ch] text-[15px] text-dim">
          Open to backend developer roles, internships, or freelance
          collaborations. Feel free to reach out through any of the channels
          below — I usually reply within a day.
        </p>

        {/* Juga masih manual dulu, nanti di-.map() di Langkah 6 */}
        <div className="flex flex-col gap-3 md:w-[380px]">
          {contacts.map((c) => {
            const isExternal = c.href.startsWith("http");

            return (
              <a
                key={c.label}
                href={c.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="flex flex-col rounded-[10px] border border-line bg-bg-soft px-5 py-4 transition hover:translate-x-1 hover:border-accent"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {c.label}
                </span>
                <span className="font-medium">{c.value}</span>
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
