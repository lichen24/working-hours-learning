import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/projects")({
  component: () => <div>Hello /admin/projects!</div>,
})
