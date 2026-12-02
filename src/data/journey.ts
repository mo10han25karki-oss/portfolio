import type { JourneyStep } from "@/types"

/** Ordered steps, oldest first. No dates are given where none are on record. */
export const journey: JourneyStep[] = [
  {
    label: "Foundation",
    title: "Studies at Yatanarpon Cyber City",
    description: "Four years of study at Yatanarpon Cyber City.",
  },
  {
    label: "Degree",
    title: "B.Sc. in ICT at Rangsit University",
    description:
      "Studying Information and Communication Technology at Rangsit International College, with a current GPA of 3.45 and expected graduation in 2027.",
  },
  {
    label: "Project",
    title: "Learning React by building Furniture Shop",
    description:
      "Structured a React + TypeScript app with nested routes, a shared layout, shadcn/ui components, a mobile menu, a theme toggle and an Embla carousel.",
    tags: ["React Router", "shadcn/ui", "Theming"],
  },
  {
    label: "Project",
    title: "Building a larger, role-based app: House For All",
    description:
      "Built a much larger app with three user roles, a service layer that enforces permission rules, data fetching with TanStack Query, Zod-validated forms and a test suite of 64 tests.",
    tags: ["TanStack Query", "Zod", "Vitest"],
  },
  {
    label: "Next",
    title: "Looking for an internship",
    description:
      "Ready to join a team, learn from experienced developers and contribute to real products.",
  },
]
