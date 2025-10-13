import { Loading } from "@/components/loading"
import { StudentProfile } from "@/pages/admin/student-profile/student-profile"
import { applicationAPI } from "@/services/API/application"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { FormatType, Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/students/$studentId/")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => {
    const [user, applications, projects, currentProjects, projectHistory] =
      await Promise.all([
        userAPI.getById(params.studentId, FormatType.FULL),
        applicationAPI.getByUserId(params.studentId),
        projectAPI.getAll(),
        projectAPI.getByUserId(params.studentId, "current"),
        projectAPI.getByUserId(params.studentId, "history"),
      ])
    return {
      user,
      applications,
      projects,
      currentProjects,
      projectHistory,
    }
  },
  pendingComponent: Loading,
  component: StudentProfile,
})
