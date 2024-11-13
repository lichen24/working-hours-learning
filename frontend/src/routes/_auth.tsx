import { createFileRoute, redirect, Outlet } from "@tanstack/react-router"
import { Navbar } from "../components/navbar/navbar"
import { Footer } from "../components/footer"
import { Privilege } from "../types/auth"
import { useAuth } from "../hooks/use-auth"
import { Dashboard } from "@/pages/admin/dashboard"

export const Route = createFileRoute("/_auth")({
  beforeLoad: async ({ context }) => {
    if (!context.auth.user) {
      throw redirect({ to: "/login" })
    }
  },
  component: () => {
    const auth = useAuth()
    if (auth?.user?.privilege !== Privilege.SUPERADMIN) {
      return (
        <>
          <Navbar />
          <Outlet />
          <Footer />
        </>
      )
    }
    return <Dashboard />
  },
})
