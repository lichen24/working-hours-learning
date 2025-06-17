import { createLazyFileRoute } from "@tanstack/react-router"
import { ForgotPassword } from "../../pages/login/components/forgotPassword"

export const Route = createLazyFileRoute("/forgot-password/")({
  component: ForgotPassword,
})
