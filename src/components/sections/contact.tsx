import { ArrowUpRight, Mail, MapPin } from "lucide-react"

import { ExternalButtonLink } from "@/components/common/button-link"
import { CopyEmailButton } from "@/components/common/copy-email-button"
import { GitHubIcon } from "@/components/common/github-icon"
import { Reveal } from "@/components/common/reveal"
import { profile } from "@/data/profile"

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="py-20 outline-none sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
          />
          <div className="relative">
            <p className="font-mono text-xs tracking-wider text-brand uppercase">
              <span aria-hidden="true">06 / </span>Contact
            </p>
            <h2
              id="contact-heading"
              className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              Looking for an intern? Let's talk.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground sm:text-lg">
              I'm open to internship opportunities in web development. Email is the best way to
              reach me, and I'll reply as soon as I can.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ExternalButtonLink
                newTab={false}
                size="lg"
                className="h-11 px-5"
                href={`mailto:${profile.email}`}
              >
                <Mail /> {profile.email}
              </ExternalButtonLink>
              <CopyEmailButton email={profile.email} />
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  <GitHubIcon className="size-4" /> github.com/{profile.githubHandle}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" /> {profile.location}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
