import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"
import { useState, type KeyboardEvent } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { ResponsiveImage } from "@/components/common/responsive-image"
import { cn } from "@/lib/utils"
import type { Screenshot } from "@/types"

type ScreenshotGalleryProps = {
  title: string
  screenshots: Screenshot[]
}

/** Thumbnail grid that opens a keyboard-navigable lightbox. */
export function ScreenshotGallery({ title, screenshots }: ScreenshotGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const count = screenshots.length
  const current = openIndex === null ? null : screenshots[openIndex]

  const step = (delta: number) =>
    setOpenIndex((index) => (index === null ? index : (index + delta + count) % count))

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1)
    if (event.key === "ArrowLeft") step(-1)
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {screenshots.map((shot, index) => {
          const portrait = shot.height > shot.width
          return (
            <li key={shot.src} className={cn(index === 0 && "sm:col-span-2")}>
              <figure>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-xl border bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  aria-label={`Enlarge screenshot: ${shot.caption}`}
                >
                  <ResponsiveImage
                    image={shot}
                    priority={index === 0}
                    sizes={
                      index === 0
                        ? "(min-width: 1024px) 760px, 100vw"
                        : "(min-width: 640px) 380px, 100vw"
                    }
                    className={cn(
                      "w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none",
                      portrait
                        ? "mx-auto aspect-[16/10] object-contain"
                        : index === 0
                          ? "h-auto"
                          : "aspect-[16/10] object-cover object-top"
                    )}
                  />
                  <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-md bg-background/90 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  {shot.caption}
                </figcaption>
              </figure>
            </li>
          )
        })}
      </ul>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          onKeyDown={onKeyDown}
          className="max-h-[calc(100svh-2rem)] gap-3 p-3 sm:max-w-[min(92vw,1200px)] sm:p-4"
        >
          {current && (
            <>
              <div className="flex items-center justify-between gap-3 pr-10">
                <DialogTitle className="text-sm">
                  {title}: {current.caption}
                </DialogTitle>
                <span className="font-mono text-xs text-muted-foreground">
                  {(openIndex ?? 0) + 1} / {count}
                </span>
              </div>
              <DialogDescription className="sr-only">{current.alt}</DialogDescription>
              <div className="relative grid min-h-0 place-items-center overflow-hidden rounded-lg bg-muted">
                <img
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt={current.alt}
                  className="max-h-[calc(100svh-8rem)] w-auto object-contain"
                />
              </div>
              {count > 1 && (
                <div className="flex justify-between gap-2">
                  <Button variant="outline" onClick={() => step(-1)} className="h-9">
                    <ChevronLeft data-icon="inline-start" /> Previous
                  </Button>
                  <Button variant="outline" onClick={() => step(1)} className="h-9">
                    Next <ChevronRight data-icon="inline-end" />
                  </Button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
