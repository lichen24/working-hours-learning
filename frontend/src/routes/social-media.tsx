import { createFileRoute, redirect } from "@tanstack/react-router"
import { Box, Heading, Flex } from "@chakra-ui/react"
import { FacebookCard } from "../pages/events/components/components/facebook-card"
import { InstagramCard } from "../pages/events/components/components/instagram-card"
import { OthersCard } from "../pages/events/components/components/others-card"

export const Route = createFileRoute("/social-media")({
  beforeLoad: async ({ context }) => {
    if (!context.auth.user) throw redirect({ to: "/login" })
  },
  component: SocialMediaPage,
})

function SocialMediaPage() {
  return (
    <Box p={5} textAlign="center">
      <Heading mb={5}>Social Media</Heading>
      <Flex justify="center" gap={5} flexWrap="wrap">
        <FacebookCard />
        <InstagramCard />
        <OthersCard />
      </Flex>
    </Box>
  )
}
