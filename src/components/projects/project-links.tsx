import { ArrowUpRight } from "lucide-react"

import { ExternalButtonLink } from "@/components/common/button-link"
import { GitHubIcon } from "@/components/common/github-icon"
import type { Project } from "@/types"

/** Live demo and repository buttons. External links open in a new tab. */
export function ProjectLinks({
  project,
  size = "default",
}: {
  project: Project
  size?: "default" | "lg"
}) {
  const height = size === "lg" ? "h-11 px-5" : "h-9 px-3.5"
  return (
    <>
      {project.liveUrl && (
        <ExternalButtonLink className={height} href={project.liveUrl}>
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
