import { Flex, Heading } from "@chakra-ui/react"
import { createLazyFileRoute } from "@tanstack/react-router"

export const Route = createLazyFileRoute("/about")({
  component: About,
})

function About() {
  ;<Flex>
    <Heading>Hello from About!</Heading>
  </Flex>
}
