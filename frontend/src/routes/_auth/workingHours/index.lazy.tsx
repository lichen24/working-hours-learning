import { createLazyFileRoute } from "@tanstack/react-router"

import { WorkingHours } from "../../../pages/workingHours/WorkingHours"

export const Route = createLazyFileRoute("/_auth/workingHours/")({
  component: WorkingHours,
})
