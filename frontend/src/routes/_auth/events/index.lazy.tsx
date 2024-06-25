import { createLazyFileRoute } from "@tanstack/react-router"

import { Events } from "../../../pages/events/Events"

export const Route = createLazyFileRoute("/_auth/events/")({
  component: Events,
})
