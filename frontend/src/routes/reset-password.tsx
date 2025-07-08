import { ResetPassword } from "@/pages/login/reset-password"
import { createFileRoute, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/reset-password")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user
    const params = new URLSearchParams(window.location.search)
    const token = params.get("token")

    if (user) throw redirect({ to: "/" })
    if (!token || token.length !== 24) throw redirect({ to: "/" })
  },
  component: ResetPassword,
})
