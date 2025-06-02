import { RouterProvider, createRouter } from "@tanstack/react-router"
import { useAuth } from "./hooks/use-auth"
import { routeTree } from "./routeTree.gen"

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultPreloadDelay: 200, // by default 50ms
  context: {
    auth: undefined!, // This will be set after we wrap the app in an AuthProvider
  },
})

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

export const App = () => {
  const auth = useAuth()

  return <RouterProvider router={router} context={{ auth }} />
}
