import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/** A list of technology tags, rendered as a semantic list for screen readers. */
export function TechList({
  items,
  className,
  label,
}: {
  items: string[]
  className?: string
  label: string
}) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Badge
            variant="secondary"
            className="h-6 rounded-md px-2 font-mono text-[0.7rem] font-normal"
          >
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
