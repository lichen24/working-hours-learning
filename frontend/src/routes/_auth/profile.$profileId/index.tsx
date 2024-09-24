import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"
import { fetchProfile } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  pendingComponent: Loading,
  component: Profile,
})
