import { Error as ErrorComponent } from "@/components/error"
import { Loading } from "@/components/loading"
import { projectAPI } from "@/services/API/project"
import { projectSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute } from "@tanstack/react-router"
import { Projects } from "../../../pages/projects/projects"

export const Route = createFileRoute("/_auth/projects/")({
  validateSearch: projectSearchSchema,
  loader: async () => {
    const projectResponse = await projectAPI.getAll()
    return { projectResponse }
  },
  errorComponent: ErrorComponent,
  pendingComponent: Loading,
  component: Projects,
})
