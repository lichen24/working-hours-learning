import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/staff")({
  component: Staff,
})

function Staff() {
  return (
    <PageContainer>
      <Heading>Staff</Heading>
    </PageContainer>
  )
}
