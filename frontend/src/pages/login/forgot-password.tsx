import { Box, Text, Flex, Heading, Button, Link } from "@chakra-ui/react"
import { EmailInputField } from "./components/email-input"
import { ForgotPassImg } from "./components/forgot-pass-img"

export const ForgotPassword = () => {
  return (
    <Box bg="white">
      <Flex justifyContent="space-between">
        <ForgotPassImg />

        <Flex
          border="#E9ECEF solid 1px"
          p="12"
          color="firma.shade"
          textAlign="center"
          flexDir="column"
          m="auto"
          zIndex="1"
          bg="white"
          fontWeight="500"
        >
          <Heading color="black">Welcome Back!</Heading>
          <Text mt="1">Enter your details to login succesfully</Text>
          <Text mt="8">
            Enter your registered email to get reset password link.
          </Text>

          <Text textAlign="left" color="black" mt="8">
            E-mail
            <Text display="inline" color="firma.red">
              *
            </Text>
          </Text>

          <EmailInputField />

          <Button width="100%" mt="10" p="6" h="56px" fontWeight="600">
            Get link
          </Button>

          <Text mt="6">
            Already have an account?{" "}
            <Link href="/login" color="firma.main" textDecor="underline">
              Login
            </Link>
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
