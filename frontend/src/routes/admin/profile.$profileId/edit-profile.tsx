import { createFileRoute, redirect } from "@tanstack/react-router"
import { FormatType, Privilege } from "@/types/user/enums.ts"
import { userAPI } from "@/services/API/user.ts"
import { EditProfile } from "@/pages/admin/profile/edit-profile.tsx"
import { Error } from "@/components/error.tsx"
import { Loading } from "@/components/loading.tsx"
import { competenceTrackAPI } from "@/services/API/competence-track.ts"
import { studyTrackAPI } from "@/services/API/study-track.ts"

export const Route = createFileRoute("/admin/profile/$profileId/edit-profile")({
  beforeLoad: ({ context, params }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]
    const isOwnProfile = user?.id === params.profileId

    if (!user || !allowedPrivileges.includes(user.privilege) || !isOwnProfile) {
      throw redirect({ to: "/login" })
    }
  },
  loader: async ({ params }) => {
    const [user, competenceTracks, studyTracks] = await Promise.all([
      userAPI.getById(params.profileId, FormatType.FULL),
      competenceTrackAPI.getAll(),
      studyTrackAPI.getAll(),
    ])
    return {
      user,
      competenceTracks,
      studyTracks,
    }
  },
  component: EditProfile,
  errorComponent: Error,
  pendingComponent: Loading,
})
