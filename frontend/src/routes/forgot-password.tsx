import { createFileRoute, redirect } from "@tanstack/react-router"
import { ForgotPassword } from "../pages/login/forgot-password"

export const Route = createFileRoute("/forgot-password")({
  beforeLoad: async ({ context }) => {
    if (context.auth.user) throw redirect({ to: "/" })
  },
  component: ForgotPassword,
})
