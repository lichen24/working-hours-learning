import { VStack, Heading, Text, Box } from "@chakra-ui/react"
// Header for the login page, login forgot password and forgot password pages.
const LoginHeader = () => {
  return (
    <Box w="auto" maxW="307px" h="auto" minH="72px">
      <VStack align="center">
        <Heading fontSize="32px" fontWeight="700" color="#2B2E48">
          Welcome Back!
        </Heading>
        <Text fontSize="16px" fontWeight="500" color="#8385A4">
          Enter your details to login successfully
        </Text>
      </VStack>
    </Box>
  )
}
export { LoginHeader }
