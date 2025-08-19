import { Privilege } from "@/types/user/enums.ts"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { Teachers } from "../../pages/admin/teachers/teachers.tsx"

export const Route = createFileRoute("/admin/teachers")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.SUPERADMIN]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: Teachers,
})
