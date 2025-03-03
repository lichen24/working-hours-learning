import { createFileRoute } from '@tanstack/react-router'
import { ResourcesPage } from '@/pages/admin/resources/resources-page'
import { AdminAuth } from '@/components/hoc/admin-auth'

export const Route = createFileRoute('/admin/resources')({
  component: AdminAuth(ResourcesPage),
})
