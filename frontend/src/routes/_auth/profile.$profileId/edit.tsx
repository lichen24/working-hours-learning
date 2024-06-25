import { createFileRoute } from "@tanstack/react-router"

import { EditProfile } from "../../../pages/profile/EditProfile"
import { fetchProfile } from "../../../services/apiServices"

export const Route = createFileRoute("/_auth/profile/$profileId/edit")({
  loader: async ({ params }) => await fetchProfile(params.profileId),
  component: EditProfile,
})
