import { createFileRoute } from "@tanstack/react-router"
import ProjectPage from "../../pages/projects/ProjectPage"
import { fetchProjectById } from "../../services/apiServices"

export const Route = createFileRoute("/projects/$projectId")({
  loader: async ({ params }) =>
    await fetchProjectById(Number(params.projectId)),
  component: ProjectPage,
})
