import { Error } from "@/components/error"
import { competenceTrackAPI } from "@/services/API/competence-track"
import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { studyTrackAPI } from "@/services/API/study-track"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => {
    const [
      profile,
      skillResponse,
      roleResponse,
      competenceTracks,
      studyTracks,
    ] = await Promise.all([
      userAPI.getById(params.profileId, FormatType.FULL),
      skillAPI.getAll(),
      roleAPI.getAll(),
      competenceTrackAPI.getAll(),
      studyTrackAPI.getAll(),
    ])
    return {
      profile,
      skillResponse,
      roleResponse,
      competenceTracks,
      studyTracks,
    }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: EditProfile,
})
