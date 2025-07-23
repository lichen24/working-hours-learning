import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { projectAPI } from "@/services/API/project"
import { createFileRoute } from "@tanstack/react-router"
import { Projects } from "../../../pages/projects/projects"

export const Route = createFileRoute("/_auth/projects/")({
  loader: async () => {
    const projectResponse = await projectAPI.getPaginatedProjects()
    return { projectResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Projects,
})
