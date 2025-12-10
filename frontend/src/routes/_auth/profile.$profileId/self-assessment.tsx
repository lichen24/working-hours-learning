import { Box } from "@chakra-ui/react"
import { createFileRoute } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"
import { DescriptionAndInstructions } from "../../../pages/profile/components/description-and-instructions"
import { SelfAssessmentBoxes } from "../../../pages/profile/components/self-assessment-boxes"

export const Route = createFileRoute(
  "/_auth/profile/$profileId/self-assessment"
)({
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = useAuth()
  const userName = `${user?.firstName} ${user?.lastName}`

  return (
    <Box maxW="7xl" mx="auto" px={4} py={8}>
      <DescriptionAndInstructions
        firstName={user?.firstName}
        lastName={user?.lastName}
      />

      <SelfAssessmentBoxes />
    </Box>
  )
}
