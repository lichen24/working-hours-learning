import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { Courses } from "@/pages/admin/courses/courses"
import { courseAPI } from "@/services/API/course"
import { Privilege } from "@/types/user/enums"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/")({
  validateSearch: paginationSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async () => {
    const [courses, participants] = await Promise.all([
      courseAPI.getAll(),
      courseAPI.getUsersCount(),
    ])
    return { courses, participants }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Courses,
})
