import { Languages } from "lucide-react"

import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { profile } from "@/data/profile"

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title="I learn by building real things.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal delay={100} className="h-fit rounded-2xl border bg-card p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Languages className="size-4 text-brand" aria-hidden="true" /> Languages I speak
          </h3>
          <dl className="mt-4 space-y-3">
            {profile.languages.map((language) => (
              <div key={language.name} className="flex items-center justify-between gap-4 text-sm">
                <dt>{language.name}</dt>
                <dd className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
                  {language.level}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
