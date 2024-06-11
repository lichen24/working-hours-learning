import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { ChakraBaseProvider } from "@chakra-ui/react"
import { routeTree } from "./routeTree.gen"

import "./index.css"
import theme from "./theme"

const router = createRouter({ routeTree })

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

// Render the app
const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  // TODO: Remove StrictMode. It calls all useEffects twice to help catch bugs etc.

  root.render(
    <StrictMode>
      <ChakraBaseProvider theme={theme}>
        <RouterProvider router={router} />
      </ChakraBaseProvider>
    </StrictMode>
  )
}
