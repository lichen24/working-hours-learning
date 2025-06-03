import { staffAPI } from "@/services/API/staff"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Staff } from "../../../pages/staff/staff-page"

export const Route = createFileRoute("/_auth/staff/")({
  loader: async () => await staffAPI.getAll(),
  pendingComponent: Loading,
  component: Staff,
})
