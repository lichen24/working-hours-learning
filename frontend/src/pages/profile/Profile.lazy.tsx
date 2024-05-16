import { Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"
import PageContainer from "../../components/PageContainer"

export const Route = createLazyFileRoute("/profile")({
  component: Profile,
})

function Profile() {
  return (
    <PageContainer>
      <Heading>Profile</Heading>
    </PageContainer>
  )
}
