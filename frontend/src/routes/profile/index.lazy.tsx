import { createLazyFileRoute } from "@tanstack/react-router"
import Profile from "../../pages/profile/Profile"

export const Route = createLazyFileRoute("/profile/")({
  component: Profile,
})
