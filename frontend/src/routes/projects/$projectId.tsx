import { createFileRoute } from "@tanstack/react-router"
import ProjectPage from "../../pages/projects/ProjectPage"

export const Route = createFileRoute("/projects/$projectId")({
  component: ProjectPage,
})
