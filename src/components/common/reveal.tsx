import { useEffect, useRef, type ElementType, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  /** Delay in ms, for staggering items in a list. */
  delay?: number
  as?: ElementType
  "aria-labelledby"?: string
}

/**
 * Fades content up when it scrolls into view. Content is visible by default
 * and is only hidden once JS runs, so nothing is lost without JS, and
 * prefers-reduced-motion turns the motion off in CSS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  "aria-labelledby": labelledBy,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.9) return // already on screen: no animation
    el.dataset.reveal = "hidden"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.reveal = "shown"
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      aria-labelledby={labelledBy}
      className={cn(className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
