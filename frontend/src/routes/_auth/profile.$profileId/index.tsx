import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"
import { FormatType } from "@/types/user/enums"
import { userAPI } from "@/services/API/user"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) =>
    await userAPI.getById(params.profileId, FormatType.FULL),
  pendingComponent: Loading,
  component: Profile,
})
