import { ArrowUpRight } from "lucide-react"

import { ExternalButtonLink } from "@/components/common/button-link"
import { GitHubIcon } from "@/components/common/github-icon"
import type { Project } from "@/types"

type ProjectLinksProps = {
  project: Project
  size?: "default" | "lg"
  /** Style of the live demo button. */
  variant?: "default" | "secondary"
}

/** Live demo and GitHub buttons. External links open in a new tab. */
export function ProjectLinks({
  project,
  size = "default",
  variant = "default",
}: ProjectLinksProps) {
  const height = size === "lg" ? "h-11 px-5" : "h-10 px-4"
  return (
    <>
      {project.liveUrl && (
        <ExternalButtonLink variant={variant} className={height} href={project.liveUrl}>
          Live demo <ArrowUpRight data-icon="inline-end" />
          <span className="sr-only">of {project.title} (opens in a new tab)</span>
        </ExternalButtonLink>
      )}
      <ExternalButtonLink variant="outline" className={height} href={project.repoUrl}>
        <GitHubIcon className="size-4" /> View on GitHub
        <span className="sr-only">: {project.title} repository (opens in a new tab)</span>
      </ExternalButtonLink>
    </>
  )
}
