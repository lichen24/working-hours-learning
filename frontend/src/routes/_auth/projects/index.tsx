import { projectAPI } from "@/services/API/project"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { Projects } from "../../../pages/projects/projects"

export const Route = createFileRoute("/_auth/projects/")({
  loader: async () => await projectAPI.getAll(),
  pendingComponent: Loading,
  component: Projects,
})
