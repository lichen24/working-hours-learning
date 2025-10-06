import { ProjectPage } from "@/pages/admin/projects/project-page"
import { Privilege } from "@/types/user/enums"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/projects/")({
  validateSearch: paginationSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: ProjectPage,
})
