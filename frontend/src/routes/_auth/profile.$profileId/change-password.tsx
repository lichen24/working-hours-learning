import { Error } from "@/components/error"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { ChangePassword } from "../../../pages/profile/components/change-password"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/change-password"
)({
  loader: async ({ params }) => {
    const user = await userAPI.getById(params.profileId, FormatType.FULL)
    return { user }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: ChangePassword,
})
