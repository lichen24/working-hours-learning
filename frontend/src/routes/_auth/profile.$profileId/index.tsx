import { Error } from "@/components/error"
import { applicationAPI } from "@/services/API/application"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"
import { Loading } from "../../../components/loading"
import { Profile } from "../../../pages/profile/profile-page"

const profileSearchSchema = z.object({
  tab: z.string().optional(),
})

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  validateSearch: profileSearchSchema,
  loader: async ({ params }) => {
    const [user, applications, projects, projectHistory] = await Promise.all([
      userAPI.getById(params.profileId, FormatType.FULL),
      applicationAPI.getByUserId(params.profileId),
      projectAPI.getByUserId(params.profileId, "current"),
      projectAPI.getByUserId(params.profileId, "history"),
    ])
    return { user, applications, projects, projectHistory }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Profile,
})
