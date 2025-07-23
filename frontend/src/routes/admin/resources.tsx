import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { Resources } from "@/pages/admin/resources/resources"
import { applicationAPI } from "@/services/API/application"
import { noteAPI } from "@/services/API/note"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/resources")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async () => {
    const [ studentsResponse, applications, projectResponse, notes] =
      await Promise.all([
        userAPI.getStudentsPaginated(),
        applicationAPI.getAll(),
        projectAPI.getPaginatedProjects(),
        noteAPI.getAll(),
      ])
    return { studentsResponse, applications, projectResponse, notes }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Resources,
})
