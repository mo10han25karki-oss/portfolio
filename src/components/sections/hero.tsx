import { ArrowRight, ArrowUpRight, GraduationCap, MapPin } from "lucide-react"
import { Link } from "react-router"

import { ButtonLink, ExternalButtonLink } from "@/components/common/button-link"
import { GitHubIcon } from "@/components/common/github-icon"
import { profile } from "@/data/profile"
import { projects } from "@/data/projects"

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
        <div className="animate-fade-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
          >
            Hi, I'm {profile.shortName}.
            <span className="mt-2 block text-muted-foreground">{profile.role}.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{profile.intro}</p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" /> {profile.location}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <GraduationCap className="size-4" aria-hidden="true" /> ICT @ Rangsit University
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink size="lg" className="h-11 px-5" to={{ hash: "#projects" }}>
              View my projects <ArrowRight data-icon="inline-end" />
            </ButtonLink>
            <ButtonLink size="lg" variant="outline" className="h-11 px-5" to={{ hash: "#contact" }}>
              Contact me
            </ButtonLink>
            <ExternalButtonLink
              size="lg"
              variant="ghost"
              className="h-11 px-4"
              href={profile.github}
            >
              <GitHubIcon className="size-4" /> GitHub
            </ExternalButtonLink>
          </div>
        </div>

        <aside
          aria-label="Quick facts"
          className="animate-fade-up rounded-2xl border bg-card/80 p-6 shadow-sm backdrop-blur [animation-delay:120ms] sm:p-7"
        >
          <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Quick facts
          </p>
          <dl className="mt-4 divide-y">
            {profile.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
              >
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd className="text-right font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Featured work
          </p>
          <ul className="mt-3 space-y-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border bg-background px-4 py-3 transition-colors hover:border-brand/50 hover:bg-brand-soft/40"
                >
                  <span>
                    <span className="block text-sm font-medium">{project.title}</span>
                    <span className="block text-xs text-muted-foreground">{project.tagline}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
