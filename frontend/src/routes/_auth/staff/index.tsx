import { createFileRoute } from "@tanstack/react-router"
import { Staff } from "../../../pages/staff/staff-page"
import { fetchStaff } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/staff/")({
  loader: async () => await fetchStaff(),
  component: Staff,
})
