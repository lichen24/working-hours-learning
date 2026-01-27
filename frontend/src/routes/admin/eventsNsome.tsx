import { Privilege } from "@/types/user/enums"
import { eventSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { Events } from "../../pages/admin/event-some/events"

export const Route = createFileRoute("/admin/eventsNsome")({
  validateSearch: eventSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [
      Privilege.ADMIN,
      Privilege.TEACHER,
      Privilege.SOME,
    ]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: Events,
})
