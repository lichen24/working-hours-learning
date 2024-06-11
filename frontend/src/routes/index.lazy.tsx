import { createLazyFileRoute } from "@tanstack/react-router"

import { HomePage } from "../pages/homePage/HomePage"

export const Route = createLazyFileRoute("/")({
  component: HomePage,
})
