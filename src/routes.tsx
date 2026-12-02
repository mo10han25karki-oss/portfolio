import { createBrowserRouter } from "react-router"

import { RootLayout } from "@/components/layout/root-layout"
import { RouteError } from "@/components/layout/route-error"
import HomePage from "@/pages/home-page"
import NotFoundPage from "@/pages/not-found-page"

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: RootLayout,
      ErrorBoundary: RouteError,
      HydrateFallback: () => null,
      children: [
        { index: true, Component: HomePage },
        {
          // Project pages are split into their own chunk; the home page stays small.
          path: "projects/:slug",
          lazy: async () => ({ Component: (await import("@/pages/project-page")).default }),
        },
        { path: "*", Component: NotFoundPage },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
)
