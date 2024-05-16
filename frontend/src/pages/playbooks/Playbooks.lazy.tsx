import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/playbooks")({
  component: Playbooks,
})

function Playbooks() {
  return (
    <PageContainer>
      <Heading>Playbooks</Heading>
    </PageContainer>
  )
}
