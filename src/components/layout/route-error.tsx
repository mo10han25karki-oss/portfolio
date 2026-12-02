import { Link, isRouteErrorResponse, useRouteError } from "react-router"

/** Shown if rendering a route throws, instead of React Router's default screen. */
export function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Something went wrong."
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center px-5 text-center">
      <h1 className="text-2xl font-semibold">{message}</h1>
      <p className="mt-3 text-muted-foreground">
        Please reload the page or go back to the homepage.
      </p>
      <Link to="/" className="mt-6 underline underline-offset-4">
        Back to the homepage
      </Link>
    </main>
  )
}
