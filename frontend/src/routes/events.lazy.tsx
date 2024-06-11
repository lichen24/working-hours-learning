import { createLazyFileRoute } from "@tanstack/react-router"

import { Events } from "../pages/events/Events"

export const Route = createLazyFileRoute("/events")({
  component: Events,
})
