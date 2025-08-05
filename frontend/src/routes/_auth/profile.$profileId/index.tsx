import { Error } from "@/components/error"
import { applicationAPI } from "@/services/API/application"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => {
    const [user, applications, projectResponse, projectHistory] =
      await Promise.all([
        userAPI.getById(params.profileId, FormatType.FULL),
        applicationAPI.getByUserId(params.profileId),
        projectAPI.getAll(),
        projectAPI.getByUserId(params.profileId, "history"),
      ])
    return { user, applications, projectResponse, projectHistory }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Profile,
})
