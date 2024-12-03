import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/projects")({
  component: () => {
    console.log("Route rendered")
    return <div>PROJECTS BELONG HERE</div>
  },
})
