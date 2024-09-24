import { createFileRoute } from "@tanstack/react-router"
import { Loading } from "../../../components/loading"
import { ProjectPage } from "../../../pages/projects/project-page"
import { fetchProjectById } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/projects/$projectId")({
  loader: async ({ params }) => await fetchProjectById(params.projectId),
  pendingComponent: Loading,
  component: ProjectPage,
})
