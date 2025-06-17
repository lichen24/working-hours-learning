import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { ChangePassword } from "../../../pages/profile/components/change-password"
import { userAPI } from "@/services/API/user"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/changepassword"
)({
  loader: async ({ params }) => {
    return await userAPI.getById(params.profileId, FormatType.FULL)
  },
  pendingComponent: Loading,
  component: ChangePassword,
})
