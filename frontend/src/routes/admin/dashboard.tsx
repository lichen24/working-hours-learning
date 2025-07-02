import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminDashboard,
})
