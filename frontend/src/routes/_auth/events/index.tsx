import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { createFileRoute } from "@tanstack/react-router"
import { Events } from "../../../pages/events/events"
import { eventAPI } from "@/services/API/event"

export const Route = createFileRoute("/_auth/events/")({
  loader: async () => {
    const events = await eventAPI.getAll()
    return { events }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Events,
})
