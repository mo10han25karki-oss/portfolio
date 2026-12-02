import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { ProjectCard } from "@/components/projects/project-card"
import { projects } from "@/data/projects"

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured projects"
      title="Things I've built."
      description="Two projects from my GitHub. Open a case study for screenshots, the full feature list and how the code is organised."
    >
      <div className="space-y-8">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} index={index} reversed={index % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
