import { createFileRoute, redirect } from "@tanstack/react-router"
import { ForgotPassword } from "../pages/login/forgot-password"

export const Route = createFileRoute("/forgot-password")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    if (user) throw redirect({ to: "/" })
  },
  component: ForgotPassword,
})
