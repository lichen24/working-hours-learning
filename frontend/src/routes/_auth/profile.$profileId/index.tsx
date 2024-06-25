import { createFileRoute } from "@tanstack/react-router"

import { fetchProfile } from "../../../services/apiServices"
import { Profile } from "../../../pages/profile/Profile"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  component: Profile,
})
