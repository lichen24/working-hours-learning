import { Loading } from "@/components/loading"
import { ViewProject } from "@/pages/admin/projects/components/view-project"
import { projectAPI } from "@/services/API/project"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/projects/$projectId/")({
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
  component: ViewProject,
})
