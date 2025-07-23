import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { createFileRoute } from "@tanstack/react-router"
import { Events } from "../../../pages/events/events"
import { eventAPI } from "@/services/API/event"

export const Route = createFileRoute("/_auth/events/")({
  loader: async () => {
    const eventResponse = await eventAPI.getPaginated()
    return { eventResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Events,
})
