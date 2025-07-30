import { ProjectsOpenApplications } from "@/pages/admin/projects/projects-open-application"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/projects/applications")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: ProjectsOpenApplications,
})
