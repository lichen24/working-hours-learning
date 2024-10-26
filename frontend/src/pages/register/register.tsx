import { Box, Text, Flex, Heading, Link, Button } from "@chakra-ui/react"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { EmailInputField } from "../login/components/email-input"
import { PasswordInputField } from "./components/password-input"

export const Register = () => {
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
          fontWeight="500"
        >
          <Heading color="black">Welcome to Project Gate!</Heading>
          <Text mt="1" mb="10">
            Enter your details to register and continue with us
          </Text>

          {/* TODO: add input fields */}
          <Flex justifyContent="space-between" width="100%" color="black">
            <Text>First name</Text>¨<Text>Last name</Text>
          </Flex>

          <Text textAlign="left" color="black" mt="8">
            E-mail
          </Text>
          <EmailInputField />

          <Text textAlign="left" color="black" mt="8">
            Password
          </Text>
          <PasswordInputField />

          <Text textAlign="left" color="black" mt="8">
            Re-Password
          </Text>
          <PasswordInputField />

          {/* TODO: add dropdown menus */}

          <Button width="100%" mt="10" p="6" h="56px" fontWeight="600">
            Register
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
