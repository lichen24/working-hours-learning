import { projectServices } from "@/services/API/project"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Projects } from "../../../pages/projects/projects"

export const Route = createFileRoute("/_auth/projects/")({
  loader: async () => await projectServices.getProjects(),
  pendingComponent: Loading,
  component: Projects,
})
