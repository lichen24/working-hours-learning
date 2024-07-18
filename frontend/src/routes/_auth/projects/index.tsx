import { createFileRoute } from "@tanstack/react-router"

import { Projects } from "../../../pages/projects/projects"
import { fetchProjects } from "../../../services/api-services"

export const Route = createFileRoute("/_auth/projects/")({
  loader: async () => await fetchProjects(),
  component: Projects,
})
