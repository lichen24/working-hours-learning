import { createLazyFileRoute } from "@tanstack/react-router"
import Staff from "../pages/staff/Staff"
import { fetchStaff } from "../services/apiServices"

export const Route = createLazyFileRoute("/staff")({
  loader: async () => await fetchStaff(),
  component: Staff,
})
