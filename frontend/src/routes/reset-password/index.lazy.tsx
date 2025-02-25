import { createLazyFileRoute } from "@tanstack/react-router"
import { resetPassword } from "../../pages/login/components/resetPassword"

export const Route = createLazyFileRoute("/reset-password/")({
  component: resetPassword,
})
