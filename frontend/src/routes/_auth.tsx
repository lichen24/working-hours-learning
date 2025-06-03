import { AdminLayout } from "@/Layouts/admin"
import { StudentLayout } from "@/Layouts/student"
import { AdminDashboard } from "@/pages/admin/admin-dashboard"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { useAuth } from "../hooks/use-auth"

export const Route = createFileRoute("/_auth")({
  beforeLoad: async ({ context }) => {
    if (!context.auth.user) {
      throw redirect({ to: "/login" })
    }

    if (context.auth.adminLogin) {
      const privilege = context.auth.user.privilege

      const redirectLocations: { [key in Privilege]: string } = {
        SUPERADMIN: "/admin/dashboard",
        ADMIN: "/admin/dashboard",
        TEACHER: "/admin/dashboard",
        PM: "/admin/projects",
        SOME: "/admin/eventsNsome",
        STUDENT: "/",
        QA: "/",
      }

      const location: string = redirectLocations[privilege]

      throw redirect({ to: location })
    }
    /* if (context.auth.user.privilege === Privilege.SUPERADMIN) {
      throw redirect({ to: "/admin/dashboard" })
    } */
  },
  component: () => {
    const auth = useAuth()
    /* if (auth?.user?.privilege !== Privilege.SUPERADMIN) {
      return <StudentLayout />
    } */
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
