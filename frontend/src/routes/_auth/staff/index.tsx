import { Error } from "@/components/error"
import { staffAPI } from "@/services/API/staff"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Staff } from "../../../pages/staff/staff-page"

export const Route = createFileRoute("/_auth/staff/")({
  loader: async () => {
    const staff = await staffAPI.getAll()
    return { staff }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Staff,
})
