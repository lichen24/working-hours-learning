import { createFileRoute, redirect } from "@tanstack/react-router"
import { Login } from "../pages/login/login"

export const Route = createFileRoute("/login")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    if (user) throw redirect({ to: "/" })
  },
  component: Login,
})
