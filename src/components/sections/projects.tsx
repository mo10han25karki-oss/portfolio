import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { FlagshipCard } from "@/components/projects/flagship-card"
import { ProjectCard } from "@/components/projects/project-card"
import { flagshipProject, projects } from "@/data/projects"

const otherProjects = projects.filter((project) => project !== flagshipProject)

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured projects"
      title="Things I've built."
      description="House For All is my flagship project. Open a case study for screenshots, the full feature list and a technical walkthrough."
    >
      <div className="space-y-8">
        <Reveal>
          <FlagshipCard project={flagshipProject} />
        </Reveal>
        {otherProjects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} index={index + 1} reversed={index % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
