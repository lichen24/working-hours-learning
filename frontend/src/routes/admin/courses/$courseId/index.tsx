import { AdminAuth } from "@/components/hoc/admin-auth"
import { Loading } from "@/components/loading"
import { ViewCourse } from "@/pages/admin/courses/view-course"
import { courseAPI } from "@/services/API/course"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/$courseId/")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user
    if (!user) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => await courseAPI.getById(params.courseId),
  pendingComponent: Loading,
  component: AdminAuth(ViewCourse),
})
