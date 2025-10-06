import { createFileRoute, redirect } from "@tanstack/react-router"
import { Events } from "../../pages/admin/event-some/events"
import { Privilege } from "@/types/user/enums"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"

export const Route = createFileRoute("/admin/eventsNsome")({
  validateSearch: paginationSearchSchema,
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
