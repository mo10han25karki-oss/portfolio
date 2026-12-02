import { Section } from "@/components/common/section"
import { Reveal } from "@/components/common/reveal"
import { journey } from "@/data/journey"

export function Journey() {
  return (
    <Section
      id="journey"
      index="05"
      eyebrow="Learning journey"
      title="How I got here."
      description="My development experience so far comes from study and personal projects. Each step built on the one before."
    >
      <ol className="relative max-w-3xl">
        {journey.map((step, index) => {
          const last = index === journey.length - 1
          return (
            <Reveal
              as="li"
              key={step.title}
              className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-10 last:pb-0"
            >
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 w-px -translate-x-1/2 bg-border"
                />
              )}
              <span
                aria-hidden="true"
                className={
                  last
                    ? "grid size-10 place-items-center rounded-full border-2 border-dashed border-brand font-mono text-xs text-brand"
                    : "grid size-10 place-items-center rounded-full border bg-card font-mono text-xs"
                }
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pt-1.5">
                <p className="font-mono text-xs tracking-wider text-brand uppercase">
                  {step.label}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-pretty text-muted-foreground">{step.description}</p>
                {step.tags && (
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Topics">
                    {step.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[0.7rem]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
