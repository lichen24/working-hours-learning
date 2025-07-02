import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { ViewCourse } from "@/pages/admin/courses/view-course"
import { courseAPI } from "@/services/API/course"
import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/$courseId/")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => {
    const course = await courseAPI.getById(params.courseId)
    return { course }
  },
  pendingComponent: Loading,
  errorComponent: Error,
  component: ViewCourse,
})
