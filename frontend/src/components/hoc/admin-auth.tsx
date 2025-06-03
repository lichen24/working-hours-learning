import { useAuth } from "@/hooks/use-auth"
import { Privilege } from "@/types/user/enums"
import { useRouter } from "@tanstack/react-router"

/*
This component is used in routes to make sure user cannot access admin routes
*/
export const AdminAuth = (Component: React.ComponentType) => {
  return (props: any) => {
    const { user } = useAuth()
    const router = useRouter()

    const allowedPrivileges = [
      Privilege.SUPERADMIN,
      Privilege.ADMIN,
      Privilege.TEACHER,
    ]

    if (!user || !allowedPrivileges.includes(user.privilege)) {
      router.navigate({ to: "/login" })
      return null
    }

    return <Component {...props} />
  }
}
