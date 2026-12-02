import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { cn } from "@/lib/utils"

type CopyEmailButtonProps = {
  email: string
  className?: string
  size?: "default" | "lg"
}

export function CopyEmailButton({ email, className, size = "lg" }: CopyEmailButtonProps) {
  const { copied, copy } = useCopyToClipboard()
  return (
    <>
      <Button
        type="button"
        variant="outline"
        size={size}
        className={cn("h-11 px-4", className)}
        onClick={() => void copy(email)}
      >
        {copied ? <Check className="text-emerald-600 dark:text-emerald-400" /> : <Copy />}
        {copied ? "Copied" : "Copy email"}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  )
}
