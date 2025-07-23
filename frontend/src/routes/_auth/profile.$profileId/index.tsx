import { Error } from "@/components/error"
import { applicationAPI } from "@/services/API/application"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"
import { projectAPI } from "@/services/API/project"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => {
    const [user, applications, projectResponse] = await Promise.all([
      userAPI.getById(params.profileId, FormatType.FULL),
      applicationAPI.getByUserId(params.profileId),
      projectAPI.getPaginatedProjects(),
    ])
    return { user, applications, projectResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Profile,
})
