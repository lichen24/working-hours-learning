import { Error } from "@/components/error.tsx"
import { roleAPI } from "@/services/API/role.ts"
import { skillAPI } from "@/services/API/skill.ts"
import { userAPI } from "@/services/API/user.ts"
import { Privilege, StudentStatus } from "@/types/user/enums.ts"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { AdminSettings } from "../../pages/admin/admin-settings/admin-settings.tsx"
import { Loading } from "@/components/loading.tsx"

export const Route = createFileRoute("/admin/settings")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async () => {
    const [students, roles, skills] = await Promise.all([
      userAPI.getActiveStudents(StudentStatus.ACTIVE),
      roleAPI.getAll(),
      skillAPI.getAll(),
    ])
    return { students, roles, skills }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: AdminSettings,
})
