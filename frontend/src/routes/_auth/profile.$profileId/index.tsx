import { userServices } from "@/services/API/user"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => await userServices.getProfile(params.profileId),
  pendingComponent: Loading,
  component: Profile,
})
