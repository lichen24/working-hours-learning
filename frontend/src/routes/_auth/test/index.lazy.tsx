import { createLazyFileRoute } from "@tanstack/react-router"

import { TestPage } from "../../../pages/testPage/TestPage"

export const Route = createLazyFileRoute("/_auth/test/")({
  component: TestPage,
})
