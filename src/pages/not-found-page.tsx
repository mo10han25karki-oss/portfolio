import { ArrowLeft } from "lucide-react"

import { ButtonLink } from "@/components/common/button-link"
import { profile } from "@/data/profile"

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <title>{`Page not found · ${profile.name}`}</title>
      <meta name="robots" content="noindex" />
      <p className="font-mono text-sm text-brand">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page doesn't exist.
      </h1>
      <p className="mt-4 text-muted-foreground">
        The link may be broken, or the page may have moved.
      </p>
      <ButtonLink className="mt-8 h-10 px-4" to="/">
        <ArrowLeft data-icon="inline-start" /> Back to the homepage
      </ButtonLink>
    </section>
  )
}
