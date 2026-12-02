import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { projectLibraries, skillGroups } from "@/data/skills"
import type { SkillGroup } from "@/types"
import { cn } from "@/lib/utils"

function SkillCard({ group, className }: { group: SkillGroup; className?: string }) {
  const Icon = group.icon
  return (
    <div className={cn("h-full rounded-2xl border bg-card p-6", className)}>
      <h3 className="flex items-center gap-2.5 font-semibold">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-brand">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        {group.title}
      </h3>
      <ul aria-label={group.title} className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill} className="rounded-md border bg-background px-2.5 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title="The tools I work with."
      description="Languages, frameworks and tools from my CV, plus the libraries I used to build the projects below."
      className="bg-muted/40"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80}>
            <SkillCard group={group} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-4">
        <SkillCard group={projectLibraries} className="border-dashed bg-transparent" />
      </Reveal>
    </Section>
  )
}
