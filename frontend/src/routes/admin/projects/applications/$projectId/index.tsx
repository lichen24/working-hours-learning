import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { ProjectOpenApplications } from "@/pages/admin/projects/project-open-application"
import { projectAPI } from "@/services/API/project"
import { Privilege } from "@/types/user/enums"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute(
  "/admin/projects/applications/$projectId/"
)({
  validateSearch: paginationSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => {
    const project = await projectAPI.getById(params.projectId)
    return { project }
  },
  pendingComponent: Loading,
  errorComponent: Error,
  component: ProjectOpenApplications,
})
