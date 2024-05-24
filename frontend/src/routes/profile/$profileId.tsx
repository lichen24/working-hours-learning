import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/profile/$profileId")({
  component: () => <div>Someone elses profile</div>,
})
