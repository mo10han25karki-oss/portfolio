import type { LucideIcon } from "lucide-react"

export type Screenshot = {
  /** 1440px-wide image (or 2x for mobile shots). */
  src: string
  /** Half-width variant for small screens. */
  srcSmall: string
  width: number
  height: number
  alt: string
  caption: string
}

export type FeatureGroup = {
  title: string
  items: string[]
}

export type Project = {
  slug: string
  title: string
  tagline: string
  category: string
  summary: string
  /** Longer overview paragraphs for the project page. */
  overview: string[]
  /** Technologies taken from the repository's package.json. */
  stack: string[]
  /** Short highlights shown on the home page card. */
  highlights: string[]
  features: FeatureGroup[]
  /** Engineering notes: how the code is organised and why. */
  engineering: string[]
  screenshots: Screenshot[]
  repoUrl: string
  liveUrl?: string
  /** Optional note shown next to the demo link (e.g. demo accounts). */
  demoNote?: string
  runLocally: string[]
  /** The flagship project gets a larger card and a technical deep dive. */
  flagship?: boolean
  deepDive?: DeepDive
}

export type ArchitectureLayer = {
  name: string
  detail: string
}

export type PermissionRow = {
  action: string
  user: boolean
  agent: "own" | boolean
  admin: boolean
}

export type Challenge = {
  title: string
  problem: string
  solution: string
}

export type DeepDive = {
  architecture: ArchitectureLayer[]
  architectureNote: string
  permissions: PermissionRow[]
  statusFlow: { from: string; to: string[] }[]
  statusNote: string
  challenges: Challenge[]
  testing: { area: string; covers: string }[]
}

export type SkillGroup = {
  title: string
  icon: LucideIcon
  skills: string[]
}

export type EducationItem = {
  institution: string
  detail?: string
  program: string
  meta: string[]
}

export type JourneyStep = {
  title: string
  label: string
  description: string
  tags?: string[]
}

export type NavItem = {
  id: string
  label: string
}
