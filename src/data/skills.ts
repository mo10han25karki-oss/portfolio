import { Code2, Layers, Wrench, Boxes } from "lucide-react"

import type { SkillGroup } from "@/types"

/** Skill groups as listed on my CV. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SQL", "Python"],
  },
  {
    title: "Frameworks",
    icon: Layers,
    skills: ["React.js", "Next.js", "Node.js", "Express", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Tools & Cloud",
    icon: Wrench,
    skills: ["Appwrite", "Supabase", "Git", "GitHub", "VS Code", "WebStorm"],
  },
]

/** Libraries used in the featured projects' source code (from their package.json files). */
export const projectLibraries: SkillGroup = {
  title: "Used in my featured projects",
  icon: Boxes,
  skills: [
    "Vite",
    "React Router",
    "Base UI",
    "TanStack Query",
    "Zustand",
    "React Hook Form",
    "Zod",
    "Vitest",
    "Testing Library",
    "Embla Carousel",
    "Lucide",
    "oxlint",
    "ESLint",
    "Prettier",
  ],
}
