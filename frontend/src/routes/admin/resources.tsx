import { AdminAuth } from "@/components/hoc/admin-auth"
import { Resources } from "@/pages/admin/resources/resources"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/resources")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user
    if (!user) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminAuth(Resources),
})
