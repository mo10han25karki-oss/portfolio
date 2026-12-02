import { render } from "@testing-library/react"
import { createMemoryRouter, RouterProvider } from "react-router"

import { RootLayout } from "@/components/layout/root-layout"
import HomePage from "@/pages/home-page"
import NotFoundPage from "@/pages/not-found-page"
import ProjectPage from "@/pages/project-page"
import { ThemeProvider } from "@/providers/theme-provider"

/** Renders the app's routes in memory at the given path. */
export function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        Component: RootLayout,
        children: [
          { index: true, Component: HomePage },
          { path: "projects/:slug", Component: ProjectPage },
          { path: "*", Component: NotFoundPage },
        ],
      },
    ],
    { initialEntries: [path] }
  )
  return {
    router,
    ...render(
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    ),
  }
}
