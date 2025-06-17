import { AdminAuth } from "@/components/hoc/admin-auth"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user
    if (!user) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminAuth(AdminDashboard),
})
