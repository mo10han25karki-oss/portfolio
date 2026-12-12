import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react"

import photo from "@/assets/profile/mohan-720.webp"
import photoSmall from "@/assets/profile/mohan-360.webp"
import { cn } from "@/lib/utils"

type HangingPortraitProps = {
  name: string
  caption: string
  className?: string
}

// Pendulum tuning: stiffness pulls back to centre, damping slows the swing,
// and a tiny periodic push keeps a gentle idle sway.
const STIFFNESS = 0.000016
const DAMPING = 0.0013
const IDLE_PUSH = 0.00004
const MAX_ANGLE = 28 // degrees

/**
 * Framed photo hanging from a nail on two strings. It sways gently on its
 * own and can be dragged (mouse or touch) to set it swinging. The motion is
 * a small damped-pendulum simulation that writes the transform directly,
 * so React does not re-render each frame. With prefers-reduced-motion the
 * frame stays still.
 */
export function HangingPortrait({ name, caption, className }: HangingPortraitProps) {
  const pivotRef = useRef<HTMLDivElement>(null)
  const swingRef = useRef<HTMLDivElement>(null)
  const state = useRef({ angle: -4, velocity: 0, dragging: false, lastAngle: 0, lastTime: 0 })

  useEffect(() => {
    const swing = swingRef.current
    if (!swing) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) {
      swing.style.transform = "rotate(0deg)"
      return
    }

    let frame = 0
    let visible = true
    let previous = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(now - previous, 48)
      previous = now
      const s = state.current
      if (!s.dragging) {
        const push = Math.sin(now / 900) * IDLE_PUSH
        s.velocity += (-STIFFNESS * s.angle - DAMPING * s.velocity + push) * dt
        s.angle += s.velocity * dt
      }
      swing.style.transform = `rotate(${s.angle.toFixed(3)}deg)`
      if (visible) frame = requestAnimationFrame(tick)
    }

    // Only animate while the frame is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
    })
    observer.observe(swing)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  const angleFromPointer = (event: ReactPointerEvent) => {
    const pivot = pivotRef.current?.getBoundingClientRect()
    if (!pivot) return 0
    const px = pivot.left + pivot.width / 2
    const py = pivot.top + pivot.height / 2
    const degrees = (Math.atan2(event.clientX - px, event.clientY - py) * -180) / Math.PI
    return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, degrees))
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const s = state.current
    s.dragging = true
    s.velocity = 0
    s.lastAngle = s.angle
    s.lastTime = performance.now()
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const s = state.current
    if (!s.dragging) return
    const now = performance.now()
    const angle = angleFromPointer(event)
    s.velocity = (angle - s.lastAngle) / Math.max(now - s.lastTime, 1)
    s.lastAngle = angle
    s.lastTime = now
    s.angle = angle
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const s = state.current
    if (!s.dragging) return
    s.dragging = false
    s.velocity = Math.max(-0.1, Math.min(0.1, s.velocity))
    event.currentTarget.releasePointerCapture(event.pointerId)
  }

  // A light tap on hover/focus gives it a small nudge.
  const nudge = () => {
    const s = state.current
    if (!s.dragging && Math.abs(s.velocity) < 0.004) s.velocity += 0.012
  }

  return (
    <figure
      className={cn(
        "relative mx-auto flex w-full max-w-[14rem] flex-col items-center sm:max-w-[17rem]",
        className
      )}
    >
      {/* Nail */}
      <div
        ref={pivotRef}
        aria-hidden="true"
        className="relative z-10 size-3.5 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 shadow-[0_1px_2px_rgba(0,0,0,0.4)] ring-2 ring-background dark:from-slate-400 dark:to-slate-600"
      />

      <div
        ref={swingRef}
        className="-mt-[7px] flex w-full origin-top touch-pan-y flex-col items-center will-change-transform select-none"
        style={{ transform: "rotate(-4deg)" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={nudge}
      >
        {/* Strings from the nail to the frame's top corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 56"
          className="h-14 w-[78%] overflow-visible text-muted-foreground/70"
        >
          <path
            d="M100 0 L8 56 M100 0 L192 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="-mt-1 w-full cursor-grab rounded-md bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0b1120] p-2.5 shadow-[0_18px_40px_-12px_rgba(11,17,32,0.55)] active:cursor-grabbing dark:from-[#60a5fa] dark:via-[#2563eb] dark:to-[#172b49]">
          <div className="rounded-sm bg-[#f8fafc] p-2.5 shadow-inner">
            <img
              src={photo}
              srcSet={`${photoSmall} 360w, ${photo} 720w`}
              sizes="(min-width: 1024px) 240px, 60vw"
              width={720}
              height={900}
              alt={`Portrait of ${name}`}
              draggable={false}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[2px] object-cover"
            />
          </div>
        </div>

        <figcaption className="-mt-3 rounded-full border bg-card px-3 py-1 text-xs font-medium shadow-sm">
          {caption}
        </figcaption>
      </div>
    </figure>
  )
}
