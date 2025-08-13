import { createFileRoute, redirect } from "@tanstack/react-router"
import { FormatType, Privilege } from "@/types/user/enums.ts"
import { userAPI } from "@/services/API/user.ts"
import { ChangePassword } from "@/pages/admin/profile/change-password.tsx"

export const Route = createFileRoute(
  "/admin/profile/$profileId/change-password"
)({
  beforeLoad: ({ context, params }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]
    const isOwnProfile = user?.id === params.profileId

    if (!user || !allowedPrivileges.includes(user.privilege) || !isOwnProfile) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => {
    const user = await userAPI.getById(params.profileId, FormatType.FULL)
    return { user }
  },
  component: ChangePassword,
})
