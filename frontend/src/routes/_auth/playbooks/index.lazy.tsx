import { createLazyFileRoute } from "@tanstack/react-router"

import { Playbooks } from "../../../pages/playbooks/Playbooks"

export const Route = createLazyFileRoute("/_auth/playbooks/")({
  component: Playbooks,
})
