import { ChakraBaseProvider } from "@chakra-ui/react"
import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { App } from "./app"
import { AuthProvider } from "./contexts/auth"
import "./index.css"
import theme from "./theme"

const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <ChakraBaseProvider theme={theme}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ChakraBaseProvider>
    </StrictMode>
  )
}
