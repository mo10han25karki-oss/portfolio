import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"

type SectionProps = {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}

/** A page section with a numbered eyebrow, heading and optional lead text. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className={cn("py-20 outline-none sm:py-28", className)}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-3 font-mono text-xs tracking-wider text-brand uppercase">
            <span aria-hidden="true">{index} / </span>
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
