import { useToast } from "@chakra-ui/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { useEffect } from "react"
import { registerGlobalSignOut } from "./contexts/auth"
import { useAuth } from "./hooks/use-auth"
import { routeTree } from "./routeTree.gen"
import { registerGlobalToast } from "./utils/toast-manager"

const queryClient = new QueryClient()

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
  const toast = useToast()

  useEffect(() => {
    registerGlobalToast(toast)
  }, [toast])

  useEffect(() => {
    registerGlobalSignOut(auth.signOut)
  }, [auth.signOut])
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} context={{ auth }} />
    </QueryClientProvider>
  )
}
