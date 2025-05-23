import { userAPI } from "@/services/API/user"
import {
  Box,
  Button,
  Flex,
  Heading,
  Link,
  Text,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { useState } from "react"
import EmailIcon from "../../assets/sms.png"
import { InputField } from "../register/components/input-field"
import { ForgotPassImg } from "./components/forgot-pass-img"

export const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const toast = useToast()
  const router = useRouter()

  const handleForgotPass = async () => {
    // FIXME: Matteus - I will refactor this in @feat/graceful-errors
    await userAPI
      .sendPasswordResetRequest(email)
      .then(() => {
        toast({
          title: "Success",
          description: "Password reset link has been sent to your email",
          status: "success",
          duration: 9000,
          isClosable: true,
        })
        router.navigate({ to: "/login" })
      })
      .catch(() => {
        toast({
          title: "Error",
          description:
            "Please make sure that your email is correct and try again",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      })

    // toast({
    //   title: "Error",
    //   description: "Something went wrong, please try again later",
    //   status: "error",
    //   duration: 9000,
    //   isClosable: true,
    // })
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
          py="20"
        >
          <Heading color="black">Welcome Back!</Heading>
          <Text mt="1">Enter your details to login succesfully</Text>
          <Text mt="8">
            Enter your registered email to get reset password link.
          </Text>

          <Flex justifyContent="flex-start" mb="-2" mt="8">
            <Text textAlign="left" color="black" mr="1px">
              E-mail
            </Text>
            <Text color="firma.red">*</Text>
          </Flex>

          <InputField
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

          <Text mt="4">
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
