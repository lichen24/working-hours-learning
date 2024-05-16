import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/events")({
  component: Events,
})

function Events() {
  return (
    <PageContainer>
      <Heading>Events</Heading>
    </PageContainer>
  )
}
