import { ArrowRight, Download, GraduationCap, Mail, MapPin, Target } from "lucide-react"
import { Link } from "react-router"

import { ButtonLink, ExternalButtonLink } from "@/components/common/button-link"
import { GitHubIcon } from "@/components/common/github-icon"
import { ResponsiveImage } from "@/components/common/responsive-image"
import { profile } from "@/data/profile"
import { flagshipProject } from "@/data/projects"

export function Hero() {
  const cover = flagshipProject.screenshots[0]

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

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
        <div className="animate-fade-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </p>

          <h1 id="hero-heading" className="text-5xl font-semibold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-muted-foreground sm:text-2xl">
            {profile.role} <span className="text-brand">·</span> ICT student
          </p>

          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{profile.intro}</p>

          <div className="mt-6 flex max-w-xl gap-3 rounded-xl border-l-4 border-brand bg-card px-4 py-3 shadow-sm">
            <Target className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
            <p className="text-sm text-pretty">
              <span className="font-semibold">Objective: </span>
              {profile.objective}
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" /> {profile.location}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <GraduationCap className="size-4" aria-hidden="true" /> B.Sc. ICT, Rangsit University
              · GPA 3.45
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink size="lg" className="h-11 px-5" to={{ hash: "#projects" }}>
              View my projects <ArrowRight data-icon="inline-end" />
            </ButtonLink>
            <ExternalButtonLink
              newTab={false}
              size="lg"
              variant="outline"
              className="h-11 px-5"
              href={profile.cvUrl}
              download={profile.cvFileName}
            >
              <Download /> Download CV
              <span className="sr-only">(PDF)</span>
            </ExternalButtonLink>
            <ButtonLink size="lg" variant="ghost" className="h-11 px-4" to={{ hash: "#contact" }}>
              <Mail /> Contact
            </ButtonLink>
            <ExternalButtonLink
              size="lg"
              variant="ghost"
              className="h-11 px-4"
              href={profile.github}
            >
              <GitHubIcon className="size-4" /> GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </ExternalButtonLink>
          </div>
        </div>

        <aside
          aria-labelledby="hero-flagship"
          className="animate-fade-up overflow-hidden rounded-2xl border bg-card shadow-sm [animation-delay:120ms]"
        >
          {cover && (
            <Link
              to={`/projects/${flagshipProject.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="block border-b bg-muted p-3"
            >
              <ResponsiveImage
                image={cover}
                priority
                sizes="(min-width: 1024px) 420px, 100vw"
                className="aspect-[16/10] w-full rounded-lg border object-cover object-top"
              />
            </Link>
          )}
          <div className="p-5 sm:p-6">
            <p className="font-mono text-xs tracking-wider text-brand uppercase">
              Flagship project
            </p>
            <h2 id="hero-flagship" className="mt-1 text-lg font-semibold">
              {flagshipProject.title}
            </h2>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              {flagshipProject.tagline}
            </p>
            <Link
              to={`/projects/${flagshipProject.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              Read the case study <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-t pt-5 text-sm">
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
