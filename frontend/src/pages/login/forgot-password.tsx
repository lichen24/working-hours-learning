import { Box, Heading, Flex } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"

export const ForgotPassword = () => {
  console.log("forgot password?")

  return (
    <PageContainer>
      <Flex alignItems="center" m="auto">
        <Box>
          <Heading>Forgot Password</Heading>
        </Box>
      </Flex>
    </PageContainer>
  )
}
