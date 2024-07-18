import { createLazyFileRoute } from "@tanstack/react-router"

import { TestPage } from "../../../pages/test-page/test-page"

export const Route = createLazyFileRoute("/_auth/test/")({
  component: TestPage,
})
