import { Link } from "react-router"

import { cn } from "@/lib/utils"

type SectionLinkProps = {
  id: string
  label: string
  active?: boolean
  className?: string
  onNavigate?: () => void
}

/** Links to a section of the home page; works from any route. */
export function SectionLink({ id, label, active, className, onNavigate }: SectionLinkProps) {
  return (
    <Link
      to={{ pathname: "/", hash: `#${id}` }}
      aria-current={active ? "location" : undefined}
      onClick={onNavigate}
      className={cn(
        "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        active && "text-foreground",
        className
      )}
    >
      {label}
    </Link>
  )
}
