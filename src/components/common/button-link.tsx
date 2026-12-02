import type { VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import { Link } from "react-router"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Variants = VariantProps<typeof buttonVariants>

/**
 * A link styled as a button. It stays a real <a>, so screen readers announce
 * it as a link (Base UI's Button would add role="button").
 */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof Link> & Variants) {
  return (
    <Link
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

/** External variant: opens in a new tab with a safe rel. */
export function ExternalButtonLink({
  className,
  variant,
  size,
  newTab = true,
  ...props
}: ComponentProps<"a"> & Variants & { newTab?: boolean }) {
  return (
    <a
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  )
}
