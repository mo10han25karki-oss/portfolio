import { ArrowRight, Check } from "lucide-react"
import { Link } from "react-router"

import { ButtonLink } from "@/components/common/button-link"
import { ResponsiveImage } from "@/components/common/responsive-image"
import { TechList } from "@/components/common/tech-list"
import { cn } from "@/lib/utils"
import type { Project } from "@/types"
import { ProjectLinks } from "./project-links"

type ProjectCardProps = {
  project: Project
  index: number
  reversed?: boolean
}

export function ProjectCard({ project, index, reversed = false }: ProjectCardProps) {
  const cover = project.screenshots[0]
  const detailPath = `/projects/${project.slug}`
  const headingId = `project-${project.slug}`

  return (
    <article
      aria-labelledby={headingId}
      className="group grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-2"
    >
      <Link
        to={detailPath}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "relative block overflow-hidden border-b bg-muted p-4 sm:p-6 lg:border-b-0",
          reversed ? "lg:order-2 lg:border-l" : "lg:border-r"
        )}
      >
        {cover && (
          <ResponsiveImage
            image={cover}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[16/10] w-full rounded-xl border object-cover object-top shadow-md transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        )}
      </Link>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="font-mono text-xs text-muted-foreground">
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} · </span>
          {project.category}
        </p>
        <h3 id={headingId} className="mt-2 text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-brand">{project.tagline}</p>
        <p className="mt-4 text-pretty text-muted-foreground">{project.summary}</p>

        <ul className="mt-5 space-y-2 text-sm">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <TechList
          items={project.stack}
          label={`Technologies used in ${project.title}`}
          className="mt-6"
        />

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <ButtonLink variant="secondary" className="h-9 px-3.5" to={detailPath}>
            Case study <ArrowRight data-icon="inline-end" />
            <span className="sr-only">: {project.title}</span>
          </ButtonLink>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}
