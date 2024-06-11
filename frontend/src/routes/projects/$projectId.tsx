import { createFileRoute } from "@tanstack/react-router"

import { ProjectPage } from "../../pages/projects/ProjectPage"
import { fetchProjectById } from "../../services/apiServices"

export const Route = createFileRoute("/projects/$projectId")({
  loader: async ({ params }) => await fetchProjectById(params.projectId),
  component: ProjectPage,
})
