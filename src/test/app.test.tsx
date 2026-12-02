import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { projects } from "@/data/projects"
import { renderAt } from "./render"

describe("home page", () => {
  it("renders every required section with a heading", () => {
    renderAt("/")
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Mohan Karki")
    expect(screen.getByText(/Objective:/)).toBeInTheDocument()
    for (const id of ["about", "skills", "projects", "education", "journey", "contact"]) {
      const section = document.getElementById(id)
      expect(section, id).not.toBeNull()
      expect(within(section!).getAllByRole("heading").length).toBeGreaterThan(0)
    }
  })

  it("links each project to its case study, repository and live demo", () => {
    renderAt("/")
    for (const project of projects) {
      const card = screen.getByRole("article", { name: project.title })
      expect(within(card).getByRole("link", { name: /case study/i })).toHaveAttribute(
        "href",
        `/projects/${project.slug}`
      )
      expect(within(card).getByRole("link", { name: /view on github/i })).toHaveAttribute(
        "href",
        project.repoUrl
      )
      if (project.liveUrl) {
        expect(within(card).getByRole("link", { name: /live demo/i })).toHaveAttribute(
          "href",
          project.liveUrl
        )
      }
    }
  })

  it("offers the CV as a PDF download", () => {
    renderAt("/")
    const links = screen.getAllByRole("link", { name: /download cv/i })
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/Mohan-Karki-CV.pdf")
      expect(link).toHaveAttribute("download")
    }
  })

  it("shows House For All as the flagship project", () => {
    renderAt("/")
    const card = screen.getByRole("article", { name: "House For All" })
    expect(within(card).getByText("Flagship project")).toBeInTheDocument()
  })

  it("opens external links in a new tab safely", () => {
    renderAt("/")
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')) {
      expect(link.rel).toContain("noreferrer")
    }
  })

  it("toggles the colour theme", async () => {
    renderAt("/")
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Switch to dark theme" }))
    expect(document.documentElement).toHaveClass("dark")
    await user.click(screen.getByRole("button", { name: "Switch to light theme" }))
    expect(document.documentElement).not.toHaveClass("dark")
  })
})

describe("project pages", () => {
  it.each(projects.map((p) => [p.slug, p] as const))("renders %s", (_slug, project) => {
    renderAt(`/projects/${project.slug}`)
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(project.title)
    expect(screen.getAllByRole("img").length).toBeGreaterThanOrEqual(project.screenshots.length)
    if (project.deepDive) {
      expect(
        screen.getByRole("table", { name: /what each role is allowed to do/i })
      ).toBeInTheDocument()
      expect(screen.getByRole("heading", { name: "Problems I solved" })).toBeInTheDocument()
    }
    for (const group of project.features) {
      expect(screen.getByRole("heading", { name: group.title })).toBeInTheDocument()
    }
  })

  it("opens the screenshot lightbox and steps through images", async () => {
    const project = projects[0]!
    renderAt(`/projects/${project.slug}`)
    const user = userEvent.setup()
    await user.click(
      screen.getByRole("button", { name: `Enlarge screenshot: ${project.screenshots[0]!.caption}` })
    )
    const dialog = await screen.findByRole("dialog")
    expect(within(dialog).getByText(`1 / ${project.screenshots.length}`)).toBeInTheDocument()
    await user.click(within(dialog).getByRole("button", { name: /next/i }))
    expect(within(dialog).getByText(`2 / ${project.screenshots.length}`)).toBeInTheDocument()
  })

  it("shows the not-found page for an unknown project", () => {
    renderAt("/projects/does-not-exist")
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("This page doesn't exist.")
  })
})

describe("routing", () => {
  it("shows the not-found page for unknown paths", () => {
    renderAt("/nope")
    expect(screen.getByRole("link", { name: /back to the homepage/i })).toHaveAttribute("href", "/")
  })
})
