import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { projectAPI } from "@/services/API/project"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute } from "@tanstack/react-router"
import { Projects } from "../../../pages/projects/projects"

export const Route = createFileRoute("/_auth/projects/")({
  validateSearch: paginationSearchSchema,
  loader: async () => {
    const projectResponse = await projectAPI.getAll()
    return { projectResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Projects,
})
