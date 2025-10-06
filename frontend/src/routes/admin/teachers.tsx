import { Privilege } from "@/types/user/enums.ts"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { Teachers } from "../../pages/admin/teachers/teachers.tsx"

export const Route = createFileRoute("/admin/teachers")({
  validateSearch: paginationSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.SUPERADMIN]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: Teachers,
})
