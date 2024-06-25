import { createFileRoute, redirect } from "@tanstack/react-router"

import { Login } from "../pages/login/Login"

export const Route = createFileRoute("/login")({
  beforeLoad: async ({ context }) => {
    if (context.auth.user) throw redirect({ to: "/" })
  },
  component: Login,
})
