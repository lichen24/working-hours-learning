import { createLazyFileRoute } from "@tanstack/react-router"

import { TestPage } from "../pages/testPage/TestPage"

export const Route = createLazyFileRoute("/test")({
  component: TestPage,
})
