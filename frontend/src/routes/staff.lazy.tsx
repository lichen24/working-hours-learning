import { createLazyFileRoute } from "@tanstack/react-router"
import Staff from "../pages/staff/Staff"
import { fetchStaff, fetchStaff1 } from "../services/apiServices"

export const Route = createLazyFileRoute("/staff")({
  loader: async () => await fetchStaff1(),
  component: Staff,
})
