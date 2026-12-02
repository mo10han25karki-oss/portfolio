import { GraduationCap, School } from "lucide-react"

import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { education } from "@/data/education"

export function Education() {
  return (
    <Section
      id="education"
      index="04"
      eyebrow="Education"
      title="Where I study."
      className="bg-muted/40"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => {
          const Icon = index === 0 ? GraduationCap : School
          return (
            <Reveal key={item.institution} delay={index * 80}>
              <article className="h-full rounded-2xl border bg-card p-6 sm:p-7">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.institution}</h3>
                {item.detail && <p className="text-sm text-muted-foreground">{item.detail}</p>}
                <p className="mt-3 font-medium">{item.program}</p>
                {item.meta.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.meta.map((meta) => (
                      <li
                        key={meta}
                        className="rounded-full border bg-background px-3 py-1 text-xs"
                      >
                        {meta}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
