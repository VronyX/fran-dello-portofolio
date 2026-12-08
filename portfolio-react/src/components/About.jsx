import Section from "./Section.jsx"

export default function About() {
  return (
    <Section id="about" number="01" label="About" title="Who I Am">
      <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-12">
        <div className="flex flex-col gap-4 text-[15px] text-dim">
          <p>
            Computer Science student at Binus University (GPA 3.59/4.0) with
            hands-on experience building{" "}
            <strong className="text-fg">enterprise backend services</strong> using{" "}
            <strong className="text-fg">ASP.NET Web API</strong> and{" "}
            <strong className="text-fg">microservice architecture</strong>, along
            with end-to-end <strong className="text-fg">Python</strong> projects
            from development to deployment.
          </p>
          <p>
            Comfortable applying <strong className="text-fg">Clean Architecture</strong>{" "}
            to separate business logic from infrastructure, keeping systems easier
            to maintain. Also familiar with{" "}
            <strong className="text-fg">containerization (Docker)</strong> and{" "}
            <strong className="text-fg">microservices orchestration</strong>. My
            motivation is to gain experience and improve my hard and soft skills
            in a team environment.
          </p>
          <p>
            Currently awaiting graduation (2026) and open to backend developer
            roles, internships, or freelance collaborations.
          </p>
        </div>

        {/* Stack card: masih ditulis manual, nanti di Langkah 6 kita ubah pakai .map() */}
        <div className="self-start rounded-[10px] border border-line bg-bg-soft px-6 py-2 font-mono text-[13px]">
          <div className="flex justify-between gap-4 border-b border-line py-3">
            <span className="text-dim">Backend</span>
            <span className="text-right">ASP.NET Web API, Python</span>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-3">
            <span className="text-dim">Architecture</span>
            <span className="text-right">Microservice, Clean Arch.</span>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-3">
            <span className="text-dim">Database</span>
            <span className="text-right">PostgreSQL, MySQL</span>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-3">
            <span className="text-dim">Tools</span>
            <span className="text-right">Postman, GitHub, Docker</span>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <span className="text-dim">Other</span>
            <span className="text-right">K2 Nintex, Power Automate</span>
          </div>
        </div>
      </div>
    </Section>
  )
}