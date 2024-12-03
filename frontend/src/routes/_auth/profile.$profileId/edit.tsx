import { competenceTrackServices } from "@/services/API/competence-track"
import { roleServices } from "@/services/API/roles"
import { skillServices } from "@/services/API/skills"
import { studyTrackServices } from "@/services/API/study-track"
import { userServices } from "@/services/API/user"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => {
    const [profile, skills, roles, competenceTracks, studyTracks] =
      await Promise.all([
        userServices.getProfile(params.profileId),
        skillServices.getSkills(),
        roleServices.getRoles(),
        competenceTrackServices.getCompetenceTrack(),
        studyTrackServices.getStudyTracks(),
      ])
    return { profile, skills, roles, competenceTracks, studyTracks }
  },
  pendingComponent: Loading,
  component: EditProfile,
})
