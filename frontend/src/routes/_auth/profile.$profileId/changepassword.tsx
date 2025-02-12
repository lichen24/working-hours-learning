import { createFileRoute } from "@tanstack/react-router"
import { ChangePassword } from "../../../pages/profile/components/change-password"
import { Loading } from "../../../components/loading"
import { userServices } from "@/services/API/user"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/changepassword"
)({
  loader: async ({ params }) => await userServices.getProfile(params.profileId),
  pendingComponent: Loading,
  component: ChangePassword,
})
