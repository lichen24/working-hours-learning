import { redirect } from "@tanstack/react-router"
import { createFileRoute } from "@tanstack/react-router"
import { Events } from "../../pages/admin/event-some/events"

export const Route = createFileRoute("/admin/eventsNsome")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    if (
      !user ||
      (user.privilege !== "SUPERADMIN" && user.privilege !== "SOME")
    ) {
      throw redirect({ to: "/login" })
    }
  },
  component: Events,
})
