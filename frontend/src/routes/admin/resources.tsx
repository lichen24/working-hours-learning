import { createFileRoute } from "@tanstack/react-router"
import { Resources } from "@/pages/admin/resources/resources"
import { AdminAuth } from "@/components/hoc/admin-auth"

export const Route = createFileRoute("/admin/resources")({
  component: AdminAuth(Resources),
})
