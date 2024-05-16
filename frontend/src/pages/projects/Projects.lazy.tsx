import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/projects")({
  component: Projects,
})

function Projects() {
  return (
    <PageContainer>
      <Heading>Projects</Heading>
    </PageContainer>
  )
}
