import { createFileRoute } from "@tanstack/react-router"
import { redirect } from "@tanstack/react-router"
import { Privilege } from "../types/auth"
import { AdminDashboard } from "../pages/admin/admin-dashboard"
// Double check for SUPERADMIN
export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ context }) => {
    if (context.auth.user?.privilege !== Privilege.SUPERADMIN) {
      throw redirect({ to: "/" })
    }
  },
  component: AdminDashboard,
})
