import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <PageContainer>
      <Heading>Welcome Home!</Heading>
    </PageContainer>
  )
}
