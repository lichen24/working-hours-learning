import HomePage from "@/pages/varaus-app/homePage/HomePage"
import { createLazyFileRoute } from "@tanstack/react-router"

export const Route = createLazyFileRoute("/_auth/varaus-app/")({
  component: HomePage,
})
