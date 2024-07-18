import { createLazyFileRoute } from "@tanstack/react-router"

import { WorkingHours } from "../../../pages/working-hours/working-hours"

export const Route = createLazyFileRoute("/_auth/working-hours/")({
  component: WorkingHours,
})
