import { AdminLayout } from "@/layouts/admin"
import { StudentLayout } from "@/layouts/student"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { useAuth } from "../hooks/use-auth"

export const Route = createFileRoute("/_auth")({
  beforeLoad: async ({ context }) => {
    if (!context.auth.user) {
      throw redirect({ to: "/login" })
    }
    if (context.auth.user.privilege === Privilege.SUPERADMIN) {
      throw redirect({ to: "/admin/dashboard" })
    }
  } /* TODO MIGHT NEED REFACTORING, DOES THE JOB ATM */,
  component: () => {
    const auth = useAuth()
    if (auth?.user?.privilege !== Privilege.SUPERADMIN) {
      return <StudentLayout />
    }
    return (
      <AdminLayout>
        <AdminDashboard />
      </AdminLayout>
    )
  },
})
