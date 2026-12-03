import { ArrowUpRight, Download, FileText, Mail, MapPin } from "lucide-react"
import type { ReactNode } from "react"

import { ExternalButtonLink } from "@/components/common/button-link"
import { CopyEmailButton } from "@/components/common/copy-email-button"
import { GitHubIcon } from "@/components/common/github-icon"
import { Reveal } from "@/components/common/reveal"
import { profile } from "@/data/profile"

type ContactCardProps = {
  icon: ReactNode
  label: string
  value: ReactNode
  action?: ReactNode
}

function ContactCard({ icon, label, value, action }: ContactCardProps) {
  return (
    <li className="flex flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-brand/50">
      <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
        {icon}
      </span>
      <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="mt-1 font-medium break-words">{value}</div>
      {action && <div className="mt-auto flex flex-wrap gap-2 pt-4">{action}</div>}
    </li>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="py-20 outline-none sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border bg-card px-6 py-14 text-center sm:px-12 sm:py-16">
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
              className="mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              Looking for a Web Development Internship?{" "}
              <span className="text-brand">Let's build something great.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground sm:text-lg">
              I'm currently seeking a Web Development Internship where I can apply my skills, learn
              from experienced developers, and contribute to real-world projects.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ExternalButtonLink
                newTab={false}
                size="lg"
                className="h-11 px-5"
                href={`mailto:${profile.email}`}
              >
                <Mail /> Email me
              </ExternalButtonLink>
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
            </div>
          </div>
        </Reveal>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Contact details">
          <ContactCard
            icon={<Mail className="size-5" aria-hidden="true" />}
            label="Email"
            value={
              <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline">
                {profile.email}
              </a>
            }
            action={<CopyEmailButton email={profile.email} className="h-9 px-3" size="default" />}
          />
          <ContactCard
            icon={<GitHubIcon className="size-5" />}
            label="GitHub"
            value={
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                {profile.githubHandle}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            }
          />
          <ContactCard
            icon={<FileText className="size-5" aria-hidden="true" />}
            label="CV"
            value={
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="underline-offset-4 hover:underline"
              >
                Download PDF
              </a>
            }
          />
          <ContactCard
            icon={<MapPin className="size-5" aria-hidden="true" />}
            label="Location"
            value={profile.location}
          />
        </ul>
      </div>
    </section>
  )
}
