import { createFileRoute, redirect } from "@tanstack/react-router"
import Login from "../pages/login/Login"
import { isAuthenticated } from "../utils/auth"

export const Route = createFileRoute("/login")({
  // beforeLoad: async () => {
  //   if (!isAuthenticated()) {
  //     console.log("User is not authenticated")
  //     throw redirect({ to: "/login" })
  //   }
  // },
  component: Login,
})
