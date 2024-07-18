import { createFileRoute } from "@tanstack/react-router"

import { ProjectPage } from "../../../pages/projects/project-page"
import { fetchProjectById } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/projects/$projectId")({
  loader: async ({ params }) => await fetchProjectById(params.projectId),
  component: ProjectPage,
})
