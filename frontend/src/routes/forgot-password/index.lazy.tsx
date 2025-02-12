import { createLazyFileRoute } from "@tanstack/react-router"
import { forgotPassword } from "../../pages/login/components/forgotPassword"

export const Route = createLazyFileRoute("/forgot-password/")({
  component: forgotPassword,
})
