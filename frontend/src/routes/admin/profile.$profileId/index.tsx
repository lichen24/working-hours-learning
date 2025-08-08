import { createFileRoute, redirect } from "@tanstack/react-router"
import { FormatType, Privilege } from "@/types/user/enums.ts"
import { Profile } from "@/pages/admin/profile/profile.tsx"
import { userAPI } from "@/services/API/user.ts"

export const Route = createFileRoute("/admin/profile/$profileId/")({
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
  component: Profile,
})
