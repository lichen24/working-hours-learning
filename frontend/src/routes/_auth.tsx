import { AdminLayout } from "@/layouts/admin"
import { StudentLayout } from "@/layouts/student"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { useAuth } from "../hooks/use-auth"

export const Route = createFileRoute("/_auth")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    if (!user) {
      throw redirect({ to: "/login" })
    }

    if (context.auth.adminLogin) {
      const redirectLocations: Record<Privilege, string> = {
        SUPERADMIN: "/admin/teachers",
        ADMIN: "/admin/dashboard",
        TEACHER: "/admin/dashboard",
        PM: "/",
        SOME: "/admin/eventsNsome",
        STUDENT: "/",
        QA: "/",
      }

      const location = redirectLocations[user.privilege]
      throw redirect({ to: location })
    }
  },
  component: () => {
    const auth = useAuth()

    if (!auth.adminLogin) {
      return <StudentLayout />
    }

    return (
      <AdminLayout>
        <AdminDashboard />
      </AdminLayout>
    )
  },
})
