import Section from "./Section.jsx"
import ProjectCard from "./ProjectCard.jsx"
import { projects } from "../data/projects.js"

export default function Projects() {
  return (
    <Section id="projects" number="02" label="Projects" title="Things I've Built">
      {/* Sementara grid dulu; di Langkah 9 diganti jadi carousel */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}