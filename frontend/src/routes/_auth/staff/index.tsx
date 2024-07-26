import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Staff } from "../../../pages/staff/staff-page"
import { fetchStaff } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/staff/")({
  loader: async () => await fetchStaff(),
  pendingComponent: Loading,
  component: Staff,
})
