import { createLazyFileRoute } from "@tanstack/react-router"

import { Staff } from "../../../pages/staff/Staff"

export const Route = createLazyFileRoute("/_auth/staff/")({
  component: Staff,
})
