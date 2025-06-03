import { AdminAuth } from "@/components/hoc/admin-auth"
import { Courses } from "@/pages/admin/courses/courses"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/courses/")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user
    if (!user) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminAuth(Courses),
})
