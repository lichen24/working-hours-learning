import { Box, Heading, Text, VStack } from "@chakra-ui/react"

interface Props {
  mt?: string
  resetPassword?: boolean
  forgotPassword?: boolean
  maxW?: string
}

// Header for the login page, login forgot password and forgot password pages.
export const LoginHeader = ({
  mt,
  resetPassword,
  forgotPassword,
  maxW = "307px",
}: Props) => {
  return (
    <Box textAlign="center" w="auto" mt={mt} maxW={maxW} h="auto" minH="72px">
      <VStack align="center">
        <Heading fontSize="3xl" fontWeight="extrabold" color="firma.text">
          Welcome Back!
        </Heading>
        <Text fontSize="md" fontWeight="medium" color="#8385A4">
          Enter your details to login successfully
        </Text>

        {forgotPassword && (
          <Text my="7%">
            Enter your registered email to get reset password link.
          </Text>
        )}

        {resetPassword && (
          <Text my="4%" color="firma.main" fontWeight="bold" fontSize="xl">
            Reset Password
          </Text>
        )}
      </VStack>
    </Box>
  )
}
