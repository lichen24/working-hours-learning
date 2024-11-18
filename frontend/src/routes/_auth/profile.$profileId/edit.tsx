import { userServices } from "@/services/API/user"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { EditProfile } from "../../../pages/profile/edit-profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => await userServices.getProfile(params.profileId),
  pendingComponent: Loading,
  component: EditProfile,
})
