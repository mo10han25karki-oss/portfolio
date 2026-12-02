import { ArrowRight, Check, Star } from "lucide-react"
import { Link } from "react-router"

import { ButtonLink } from "@/components/common/button-link"
import { ResponsiveImage } from "@/components/common/responsive-image"
import { TechList } from "@/components/common/tech-list"
import type { Project } from "@/types"
import { ProjectLinks } from "./project-links"

/** Large, full-width card for the flagship project. */
export function FlagshipCard({ project }: { project: Project }) {
  const detailPath = `/projects/${project.slug}`
  const headingId = `project-${project.slug}`
  const [cover, ...rest] = project.screenshots.filter((shot) => shot.width > shot.height)
  const thumbs = rest.slice(0, 3)

  return (
    <article
      aria-labelledby={headingId}
      className="overflow-hidden rounded-3xl border border-brand/30 bg-card shadow-sm ring-1 ring-brand/10"
    >
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:p-10">
        <div className="flex flex-col">
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">
            <Star className="size-3.5" aria-hidden="true" /> Flagship project
          </p>
          <h3 id={headingId} className="mt-4 text-3xl font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1 font-medium text-brand">{project.tagline}</p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">{project.category}</p>
          <p className="mt-4 text-pretty text-muted-foreground">{project.summary}</p>

          <ul className="mt-5 space-y-2 text-sm">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {project.deepDive && (
            <div className="mt-6">
              <p className="text-xs font-medium text-muted-foreground">Architecture</p>
              <ol
                className="mt-2 flex flex-wrap items-center gap-1.5 text-xs"
                aria-label="Architecture layers"
              >
                {project.deepDive.architecture.map((layer, index) => (
                  <li key={layer.name} className="flex items-center gap-1.5">
                    {index > 0 && (
                      <ArrowRight className="size-3 text-muted-foreground" aria-hidden="true" />
                    )}
                    <span className="rounded-md border bg-background px-2 py-1">{layer.name}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <TechList
            items={project.stack}
            label={`Technologies used in ${project.title}`}
            className="mt-6"
          />

          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            <ButtonLink className="h-10 px-4" to={detailPath}>
              Read the case study <ArrowRight data-icon="inline-end" />
              <span className="sr-only">: {project.title}</span>
            </ButtonLink>
            <ProjectLinks project={project} variant="secondary" />
          </div>
        </div>

        <Link to={detailPath} tabIndex={-1} aria-hidden="true" className="group block space-y-3">
          {cover && (
            <ResponsiveImage
              image={cover}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[16/10] w-full rounded-xl border object-cover object-top shadow-md transition-transform duration-500 group-hover:scale-[1.01] motion-reduce:transition-none"
            />
          )}
          <div className="grid grid-cols-3 gap-3">
            {thumbs.map((shot) => (
              <ResponsiveImage
                key={shot.src}
                image={shot}
                sizes="(min-width: 1024px) 200px, 33vw"
                className="aspect-[16/10] w-full rounded-lg border object-cover object-top"
              />
            ))}
          </div>
        </Link>
      </div>
    </article>
  )
}
