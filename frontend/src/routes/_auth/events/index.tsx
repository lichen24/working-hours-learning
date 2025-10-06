import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute } from "@tanstack/react-router"
import { Events } from "../../../pages/events/events"
import { eventAPI } from "@/services/API/event"

export const Route = createFileRoute("/_auth/events/")({
  validateSearch: paginationSearchSchema,
  loader: async () => {
    const eventResponse = await eventAPI.getAll()
    return { eventResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Events,
})
