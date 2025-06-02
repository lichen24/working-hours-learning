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

    if (!user || user.privilege !== Privilege.SUPERADMIN) {
      router.navigate({ to: "/login" })
      return null
    }

    return <Component {...props} />
  }
}
