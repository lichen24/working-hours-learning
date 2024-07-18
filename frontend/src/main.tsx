import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { ChakraBaseProvider } from "@chakra-ui/react"
import { routeTree } from "./routeTree.gen"

import "./index.css"
import theme from "./theme"
import { AuthProvider } from "./contexts/auth"
import { useAuth } from "./hooks/use-auth"

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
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

const InnerApp = () => {
  const auth = useAuth()
  return <RouterProvider router={router} context={{ auth }} />
}

const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <ChakraBaseProvider theme={theme}>
        <AuthProvider>
          <InnerApp />
        </AuthProvider>
      </ChakraBaseProvider>
    </StrictMode>
  )
}
