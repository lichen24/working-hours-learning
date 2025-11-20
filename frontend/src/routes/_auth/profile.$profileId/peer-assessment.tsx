import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/peer-assessment"
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/profile/$profileId/peer-assessment"!</div>
}
