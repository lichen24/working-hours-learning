import { personnelServices } from "@/services/API/personel"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Staff } from "../../../pages/staff/staff-page"

export const Route = createFileRoute("/_auth/staff/")({
  loader: async () => await personnelServices.getPersonnel(),
  pendingComponent: Loading,
  component: Staff,
})
