import { createLazyFileRoute } from "@tanstack/react-router"

import { Staff } from "../../../pages/staff/staff"

export const Route = createLazyFileRoute("/_auth/staff/")({
  component: Staff,
})
