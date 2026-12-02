import { useEffect, useState } from "react"

/**
 * Returns the id of the section currently in the upper part of the viewport,
 * so the header can highlight the matching link.
 */
export function useActiveSection(ids: string[], enabled = true): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(",")

  useEffect(() => {
    if (!enabled) return
    const elements = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const visible = new Map<string, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        const first = elements.find((el) => visible.get(el.id))
        setActive(first ? first.id : null)
      },
      // A band across the upper-middle of the screen decides the "current" section.
      { rootMargin: "-30% 0px -60% 0px" }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key, enabled])

  return enabled ? active : null
}
