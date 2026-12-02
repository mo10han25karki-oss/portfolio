import { ArrowUp, Mail } from "lucide-react"

import { GitHubIcon } from "@/components/common/github-icon"
import { profile } from "@/data/profile"

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <p>
          © {year} {profile.name}. Built with React, TypeScript and Tailwind CSS.
        </p>
        <div className="flex items-center gap-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md p-2 transition-colors hover:text-foreground"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubIcon className="size-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md p-2 transition-colors hover:text-foreground"
            aria-label={`Email ${profile.email}`}
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#top"
            className="ml-2 inline-flex items-center gap-1 rounded-md p-2 transition-colors hover:text-foreground"
          >
            <ArrowUp className="size-4" aria-hidden="true" /> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
