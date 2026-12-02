import { ArrowLeft, ArrowRight, Check, Info, Terminal } from "lucide-react"
import { Link, useParams } from "react-router"

import { ButtonLink } from "@/components/common/button-link"
import { Reveal } from "@/components/common/reveal"
import { TechList } from "@/components/common/tech-list"
import { DeepDive } from "@/components/projects/deep-dive"
import { ProjectLinks } from "@/components/projects/project-links"
import { ScreenshotGallery } from "@/components/projects/screenshot-gallery"
import { profile } from "@/data/profile"
import { getProject, projects } from "@/data/projects"
import NotFoundPage from "./not-found-page"

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFoundPage />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <title>{`${project.title} · ${profile.name}`}</title>
      <meta name="description" content={project.summary} />

      <nav aria-label="Breadcrumb">
        <Link
          to={{ pathname: "/", hash: "#projects" }}
          className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>
      </nav>

      <header className="mt-8 max-w-3xl animate-fade-up">
        <p className="font-mono text-xs tracking-wider text-brand uppercase">
          {project.flagship && "Flagship project · "}
          {project.category}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground sm:text-xl">{project.tagline}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          <ProjectLinks project={project} size="lg" />
        </div>
        {project.demoNote && (
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {project.demoNote}
          </p>
        )}
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-14">
        <div className="min-w-0 space-y-16">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="text-2xl font-semibold tracking-tight">
              Overview
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-pretty text-muted-foreground">
              {project.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="screens-heading">
            <h2 id="screens-heading" className="mb-5 text-2xl font-semibold tracking-tight">
              Screenshots
            </h2>
            <ScreenshotGallery title={project.title} screenshots={project.screenshots} />
          </section>

          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className="text-2xl font-semibold tracking-tight">
              Main features
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.features.map((group) => (
                <Reveal key={group.title} className="rounded-2xl border bg-card p-6">
                  <h3 className="font-semibold">{group.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="engineering-heading">
            <h2 id="engineering-heading" className="text-2xl font-semibold tracking-tight">
              How it's built
            </h2>
            <ol className="mt-6 space-y-4">
              {project.engineering.map((note, noteIndex) => (
                <li key={note.slice(0, 24)} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span aria-hidden="true" className="font-mono text-sm text-brand">
                    {String(noteIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="text-pretty text-muted-foreground">{note}</p>
                </li>
              ))}
            </ol>
          </section>

          {project.deepDive && <DeepDive data={project.deepDive} />}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <section aria-labelledby="stack-heading" className="rounded-2xl border bg-card p-6">
            <h2 id="stack-heading" className="text-sm font-semibold">
              Tech stack
            </h2>
            <TechList
              items={project.stack}
              label={`Technologies used in ${project.title}`}
              className="mt-4"
            />
          </section>
          <section aria-labelledby="run-heading" className="rounded-2xl border bg-card p-6">
            <h2 id="run-heading" className="flex items-center gap-2 text-sm font-semibold">
              <Terminal className="size-4" aria-hidden="true" /> Run it locally
            </h2>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-6">
              <code>{project.runLocally.map((command) => `$ ${command}`).join("\n")}</code>
            </pre>
          </section>
        </aside>
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="mt-20 border-t pt-10">
          <p className="text-sm text-muted-foreground">Next project</p>
          <Link
            to={`/projects/${next.slug}`}
            className="group mt-2 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {next.title}
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </nav>
      )}

      <div className="mt-10">
        <ButtonLink variant="ghost" className="h-9 px-3" to={{ pathname: "/", hash: "#contact" }}>
          Get in touch about this project <ArrowRight data-icon="inline-end" />
        </ButtonLink>
      </div>
    </article>
  )
}
