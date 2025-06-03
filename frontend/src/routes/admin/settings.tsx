import { Privilege } from "@/types/user/enums.ts"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { AdminSettings } from "../../pages/admin/adminsettings/adminsettings.tsx"

export const Route = createFileRoute("/admin/settings")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    const allowedPrivileges = [
      Privilege.SUPERADMIN,
      Privilege.ADMIN,
      Privilege.TEACHER,
    ]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminSettings,
})
