import { ChakraBaseProvider } from "@chakra-ui/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { App } from "./app"
import { AuthProvider } from "./contexts/auth"
import "./index.css"
import theme from "./theme"

const queryClient = new QueryClient()

const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ChakraBaseProvider theme={theme}>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ChakraBaseProvider>
      </QueryClientProvider>
    </StrictMode>
  )
}
