import { Error as ErrorComponent } from "@/components/error.tsx"
import { Loading } from "@/components/loading.tsx"
import { Privilege } from "@/types/user/enums.ts"
import { adminSettingsSearchSchema } from "@/utils/pagination-search-validator"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { AdminSettings } from "../../pages/admin/admin-settings/admin-settings.tsx"

export const Route = createFileRoute("/admin/settings")({
  validateSearch: adminSettingsSearchSchema,
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    const allowedPrivileges = [Privilege.ADMIN, Privilege.TEACHER]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      throw redirect({ to: "/login" })
    }
  },
  errorComponent: ErrorComponent,
  pendingComponent: Loading,
  component: AdminSettings,
})
