import { projectAPI } from "@/services/API/project"
import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { ProjectPage } from "../../../pages/projects/project-page"

export const Route = createFileRoute("/_auth/projects/$projectId")({
  loader: async ({ params }) => await projectAPI.getById(params.projectId),
  pendingComponent: Loading,
  component: ProjectPage,
})
