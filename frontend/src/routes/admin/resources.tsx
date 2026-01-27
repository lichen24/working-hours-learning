import { Error as ErrorComponent } from "@/components/error"
import { Loading } from "@/components/loading"
import { Resources } from "@/pages/admin/resources/resources"
import { Privilege } from "@/types/user/enums"
import { resourcesSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/resources")({
  validateSearch: resourcesSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  errorComponent: ErrorComponent,
  pendingComponent: Loading,
  component: Resources,
})
