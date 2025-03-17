import { redirect } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { AdminSettings } from '../../pages/admin/adminsettings/adminsettings.tsx'

export const Route = createFileRoute('/admin/settings')({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    if (!user || user.privilege !== 'SUPERADMIN') {
      throw redirect({ to: '/login' })
    }
  },
  component: AdminSettings,
})
