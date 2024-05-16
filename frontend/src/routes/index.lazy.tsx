import { Flex, Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"

export const Route = createLazyFileRoute("/")({
  component: Index,
})

function Index() {
  return (
    <Flex>
      <Heading>Welcome Home!</Heading>
    </Flex>
  )
}
