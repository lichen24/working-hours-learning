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
    const [user, applications, projects] = await Promise.all([
      userAPI.getById(params.profileId, FormatType.FULL),
      applicationAPI.getByUserId(params.profileId),
      projectAPI.getAll(),
    ])
    return { user, applications, projects }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Profile,
})
