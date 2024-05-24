import { createLazyFileRoute } from "@tanstack/react-router"
import Projects from "../../pages/projects/Projects"

export const Route = createLazyFileRoute("/projects")({
  component: Projects,
})
