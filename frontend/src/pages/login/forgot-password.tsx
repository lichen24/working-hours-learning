import { useState } from "react"
import { Box, Text, Flex, Heading, Button, Link } from "@chakra-ui/react"
import { InputField } from "../register/components/input-field"
import { ForgotPassImg } from "./components/forgot-pass-img"
import EmailIcon from "../../assets/sms.png"

export const ForgotPassword = () => {
  const [email, setEmail] = useState("")

  const handleForgotPass = () => {
    console.log(email)
  }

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

          <Text textAlign="left" color="black" mt="8" mb="-2">
            E-mail
            <Text display="inline" color="firma.red">
              *
            </Text>
          </Text>

          <InputField
            label=""
            placeholder="Enter your School e-mail"
            type="email"
            icon={EmailIcon}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            width="100%"
            mt="10"
            p="6"
            h="56px"
            fontWeight="600"
            onClick={handleForgotPass}
          >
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
