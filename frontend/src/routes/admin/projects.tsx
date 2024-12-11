import { createFileRoute } from "@tanstack/react-router"
import { AdminProjectPage } from "@/pages/admin/projects/project-page"
import { AdminAuth } from "@/components/hoc/admin-auth"

export const Route = createFileRoute("/admin/projects")({
  component: AdminAuth(AdminProjectPage),
})
