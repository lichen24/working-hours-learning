import { createFileRoute } from "@tanstack/react-router"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { AdminAuth } from "@/components/hoc/admin-auth"

export const Route = createFileRoute("/admin/dashboard")({
  component: AdminAuth(AdminDashboard),
})
