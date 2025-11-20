import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/self-assessment"
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/profile/$profileId/self-assessment"!</div>
}
