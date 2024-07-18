import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { ChakraBaseProvider } from "@chakra-ui/react"

import "./index.css"
import theme from "./theme"
import { AuthProvider } from "./contexts/auth"
import { App } from "./app"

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
