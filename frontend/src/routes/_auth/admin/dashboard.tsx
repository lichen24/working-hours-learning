import { createFileRoute } from "@tanstack/react-router"
import { Dashboard } from "../../../pages/admin/dashboard"

export const Route = createFileRoute("/_auth/admin/dashboard")({
  component: () => {
    return <Dashboard />
  },
})
