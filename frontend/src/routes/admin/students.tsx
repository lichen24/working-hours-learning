import { redirect } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { Students } from '../../pages/admin/students/students.tsx'

export const Route = createFileRoute('/admin/students')({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    if (!user || user.privilege !== 'SUPERADMIN') {
      throw redirect({ to: '/login' })
    }
  },
  component: Students,
})
