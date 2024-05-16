import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/workingHours")({
  component: WorkingHours,
})

function WorkingHours() {
  return (
    <PageContainer>
      <Heading>WorkingHours</Heading>
    </PageContainer>
  )
}
