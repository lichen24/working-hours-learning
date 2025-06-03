import { Privilege } from "@/types/user/enums"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { Events } from "../../pages/admin/event-some/events"

export const Route = createFileRoute("/admin/eventsNsome")({
  beforeLoad: async ({ context }) => {
    const user = context.auth?.user

    const allowedPrivileges = [
      Privilege.SUPERADMIN,
      Privilege.ADMIN,
      Privilege.SOME,
      Privilege.TEACHER,
    ]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  component: Events,
})
