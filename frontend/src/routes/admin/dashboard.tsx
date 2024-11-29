import { redirect } from "@tanstack/react-router"
import { createFileRoute } from "@tanstack/react-router"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    if (!user || user.privilege !== "SUPERADMIN") {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminDashboard,
})
