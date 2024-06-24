import { createFileRoute } from "@tanstack/react-router"

import { Projects } from "../../../pages/projects/Projects"
import { fetchProjects } from "../../../services/apiServices"

export const Route = createFileRoute("/_auth/projects/")({
  loader: async () => await fetchProjects(),
  component: Projects,
})
