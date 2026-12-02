import type { Screenshot } from "@/types"
import { cn } from "@/lib/utils"

type ResponsiveImageProps = {
  image: Screenshot
  sizes: string
  className?: string
  priority?: boolean
}

/** Screenshot with a small/large srcset and fixed dimensions to avoid layout shift. */
export function ResponsiveImage({
  image,
  sizes,
  className,
  priority = false,
}: ResponsiveImageProps) {
  const smallWidth = Math.round(image.width / 2)
  return (
    <img
      src={image.src}
      srcSet={`${image.srcSmall} ${smallWidth}w, ${image.src} ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("bg-muted", className)}
    />
  )
}
