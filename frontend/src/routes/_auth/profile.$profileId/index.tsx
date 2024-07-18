import { createFileRoute } from "@tanstack/react-router"

import { fetchProfile } from "../../../services/api-services"
import { Profile } from "../../../pages/profile/profile-page"

export const Route = createFileRoute("/_auth/profile/$profileId/")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  component: Profile,
})
