import { createFileRoute, redirect } from "@tanstack/react-router"
import { Register } from "../pages/register/register"

export const Route = createFileRoute("/register")({
  beforeLoad: async ({ context }) => {
    if (context.auth.user) throw redirect({ to: "/" })
  },
  component: Register,
})
