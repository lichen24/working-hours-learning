import { Error } from "@/components/error.tsx"
import { Privilege } from "@/types/user/enums.ts"
import { paginationSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { AdminSettings } from "../../pages/admin/admin-settings/admin-settings.tsx"
import { Loading } from "@/components/loading.tsx"

export const Route = createFileRoute("/admin/settings")({
  validateSearch: paginationSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: AdminSettings,
})
