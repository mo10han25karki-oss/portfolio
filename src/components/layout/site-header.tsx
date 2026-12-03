import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router"

import { ButtonLink } from "@/components/common/button-link"
import { sectionNav } from "@/data/navigation"
import { profile } from "@/data/profile"
import { useActiveSection } from "@/hooks/use-active-section"
import { cn } from "@/lib/utils"
import { MobileNav } from "./mobile-nav"
import { SectionLink } from "./nav-link"
import { ThemeToggle } from "./theme-toggle"

const sectionIds = sectionNav.map((item) => item.id)

export function SiteHeader() {
  const { pathname } = useLocation()
  const onHome = pathname === "/"
  const active = useActiveSection(sectionIds, onHome)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-transparent transition-colors duration-300",
        scrolled &&
          "border-border bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/70"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-semibold text-primary-foreground transition-transform group-hover:-rotate-6"
          >
            M
          </span>
          <span className="sr-only sm:not-sr-only">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center md:flex">
          {sectionNav.map((item) => (
            <SectionLink
              key={item.id}
              id={item.id}
              label={item.label}
              active={active === item.id}
            />
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ButtonLink
            className="hidden h-9 px-3.5 sm:inline-flex"
            to={{ pathname: "/", hash: "#contact" }}
          >
            Get in touch
          </ButtonLink>
          <MobileNav items={sectionNav} active={active} />
        </div>
      </div>
    </header>
  )
}
