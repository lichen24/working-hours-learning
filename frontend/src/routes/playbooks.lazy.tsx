import { createLazyFileRoute } from "@tanstack/react-router"

import { Playbooks } from "../pages/playbooks/Playbooks"

export const Route = createLazyFileRoute("/playbooks")({
  component: Playbooks,
})
