import { useEffect } from "react"
import { useLocation } from "react-router"

/**
 * Scrolls to the section named in the URL hash after navigation (also when
 * coming from another page), or to the top when the path changes.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait a frame so the target page has rendered.
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ block: "start" })
          target.focus({ preventScroll: true })
        }
      })
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash, key])

  return null
}
