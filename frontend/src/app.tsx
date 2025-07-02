import { useToast } from "@chakra-ui/react"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { useEffect } from "react"
import { useAuth } from "./hooks/use-auth"
import { routeTree } from "./routeTree.gen"
import { registerGlobalToast } from "./utils/toast-manager"
import { registerGlobalSignOut } from "./contexts/auth"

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

  return <RouterProvider router={router} context={{ auth }} />
}
