import { competenceTrackAPI } from "@/services/API/competence-track"
import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"
import { studyTrackAPI } from "@/services/API/study-track"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => {
    const [profile, skills, roles, competenceTracks, studyTracks] =
      await Promise.all([
        userAPI.getById(params.profileId, FormatType.FULL),
        skillAPI.getAll(),
        roleAPI.getAll(),
        competenceTrackAPI.getAll(),
        studyTrackAPI.getAll(),
      ])
    return { profile, skills, roles, competenceTracks, studyTracks }
  },
  pendingComponent: Loading,
  component: EditProfile,
})
