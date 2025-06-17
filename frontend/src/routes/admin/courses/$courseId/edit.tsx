import { AdminAuth } from "@/components/hoc/admin-auth"
import { EditCourse } from "@/pages/admin/courses/edit-course"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/$courseId/edit")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user
    if (!user) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminAuth(EditCourse),
})
