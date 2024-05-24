import { createFileRoute } from "@tanstack/react-router"
import Profile from "../pages/profile/Profile"
import { fetchProfile } from "../services/apiServices"

export const Route = createFileRoute("/profile/$profileId")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  component: Profile,
})
