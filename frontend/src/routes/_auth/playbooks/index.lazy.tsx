import { createLazyFileRoute } from "@tanstack/react-router"

import { Playbooks } from "../../../pages/playbooks/playbooks"

export const Route = createLazyFileRoute("/_auth/playbooks/")({
  component: Playbooks,
})
