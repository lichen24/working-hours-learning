import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"
import {
  fetchCompetenceTracks,
  fetchProfile,
  fetchRoles,
  fetchSkills,
  fetchStudyTracks,
} from "../../../services/api-services"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => {
    const [profile, skills, roles, competenceTracks, studyTracks] =
      await Promise.all([
        fetchProfile(params.profileId),
        fetchSkills(),
        fetchRoles(),
        fetchCompetenceTracks(),
        fetchStudyTracks(),
      ])
    return { profile, skills, roles, competenceTracks, studyTracks }
  },
  pendingComponent: Loading,
  component: EditProfile,
})
