import { ArrowDown, ArrowRight, Check, Minus, User } from "lucide-react"

import { Reveal } from "@/components/common/reveal"
import type { DeepDive as DeepDiveData, PermissionRow } from "@/types"

function Allowed({ value }: { value: PermissionRow["agent"] }) {
  if (value === "own") {
    return (
      <span className="rounded-md bg-brand-soft px-1.5 py-0.5 text-xs font-medium text-brand">
        Own only
      </span>
    )
  }
  return value ? (
    <>
      <Check className="mx-auto size-4 text-brand" aria-hidden="true" />
      <span className="sr-only">Yes</span>
    </>
  ) : (
    <>
      <Minus className="mx-auto size-4 text-muted-foreground/60" aria-hidden="true" />
      <span className="sr-only">No</span>
    </>
  )
}

function SubHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="text-lg font-semibold tracking-tight">
      {children}
    </h3>
  )
}

/** Technical walkthrough for the flagship project. */
export function DeepDive({ data }: { data: DeepDiveData }) {
  return (
    <section aria-labelledby="deep-dive-heading" className="space-y-12">
      <div>
        <p className="font-mono text-xs tracking-wider text-brand uppercase">Technical deep dive</p>
        <h2 id="deep-dive-heading" className="mt-1 text-2xl font-semibold tracking-tight">
          How it works under the hood
        </h2>
      </div>

      <Reveal as="section" aria-labelledby="arch-heading">
        <SubHeading id="arch-heading">Layered architecture</SubHeading>
        <ol className="mt-5 space-y-2">
          {data.architecture.map((layer, index) => (
            <li key={layer.name}>
              {index > 0 && (
                <ArrowDown
                  className="mx-auto mb-2 size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <div className="grid gap-1 rounded-xl border bg-card p-4 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-4">
                <p className="flex items-center gap-2 font-medium">
                  <span className="grid size-6 place-items-center rounded-md bg-brand text-xs text-brand-foreground">
                    {index + 1}
                  </span>
                  {layer.name}
                </p>
                <p className="text-sm text-pretty text-muted-foreground">{layer.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-pretty text-muted-foreground">{data.architectureNote}</p>
      </Reveal>

      <Reveal as="section" aria-labelledby="perm-heading">
        <SubHeading id="perm-heading">Role-based permissions</SubHeading>
        <div className="relative mt-5 overflow-x-auto rounded-xl border bg-card">
          <table className="w-full min-w-[32rem] text-sm">
            <caption className="sr-only">What each role is allowed to do</caption>
            <thead className="border-b bg-muted/60 text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Action
                </th>
                {["User", "Agent", "Admin"].map((role) => (
                  <th key={role} scope="col" className="w-24 px-2 py-3 text-center font-medium">
                    <span className="inline-flex items-center gap-1">
                      <User className="size-3.5" aria-hidden="true" />
                      {role}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.permissions.map((row) => (
                <tr key={row.action}>
                  <th scope="row" className="px-4 py-3 text-left font-normal">
                    {row.action}
                  </th>
                  <td className="px-2 py-3 text-center">
                    <Allowed value={row.user} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <Allowed value={row.agent} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <Allowed value={row.admin} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="status-heading">
        <SubHeading id="status-heading">Listing status workflow</SubHeading>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {data.statusFlow.map((step) => (
            <li
              key={step.from}
              className="flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm"
            >
              <span className="rounded-md bg-secondary px-2 py-0.5 font-medium">{step.from}</span>
              <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
              <span className="sr-only">can move to</span>
              {step.to.length > 0 ? (
                step.to.map((target) => (
                  <span key={target} className="rounded-md border px-2 py-0.5">
                    {target}
                  </span>
                ))
              ) : (
                <span className="text-muted-foreground">Admin decides (approve or reject)</span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-pretty text-muted-foreground">{data.statusNote}</p>
      </Reveal>

      <section aria-labelledby="challenges-heading">
        <SubHeading id="challenges-heading">Problems I solved</SubHeading>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {data.challenges.map((challenge) => (
            <Reveal key={challenge.title} as="article" className="rounded-2xl border bg-card p-5">
              <h4 className="font-semibold">{challenge.title}</h4>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Problem
                  </dt>
                  <dd className="mt-0.5 text-pretty">{challenge.problem}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-brand uppercase">
                    Solution
                  </dt>
                  <dd className="mt-0.5 text-pretty text-muted-foreground">{challenge.solution}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" aria-labelledby="testing-heading">
        <SubHeading id="testing-heading">Automated tests</SubHeading>
        <p className="mt-2 text-sm text-muted-foreground">
          64 tests in 6 files, run with Vitest and Testing Library.
        </p>
        <dl className="mt-4 divide-y rounded-xl border bg-card">
          {data.testing.map((item) => (
            <div
              key={item.area}
              className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-[10rem_1fr] sm:gap-4"
            >
              <dt className="font-medium">{item.area}</dt>
              <dd className="text-pretty text-muted-foreground">{item.covers}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
