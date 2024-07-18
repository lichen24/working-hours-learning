import { createLazyFileRoute } from "@tanstack/react-router"

import { HomePage } from "../../pages/home-page/home-page"

export const Route = createLazyFileRoute("/_auth/")({
  component: HomePage,
})
