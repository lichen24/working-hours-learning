import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"
import { fetchProfile } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  pendingComponent: Loading,
  component: EditProfile,
})
