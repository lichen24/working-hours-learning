import { toastBaseConfig } from "@/config/toast"
import { userAPI } from "@/services/API/user"
import { displayErrorToast } from "@/utils/toast-manager"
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
import { HttpStatusCode } from "axios"
import { useState } from "react"
import EmailIcon from "../../assets/sms.png"
import { InputField } from "../register/components/input-field"
import { ForgotPassImg } from "./components/forgot-pass-img"

export const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const toast = useToast()
  const router = useRouter()

  const handleForgotPass = async () => {
    try {
      await userAPI.sendPasswordResetRequest(email)

      toast({
        ...toastBaseConfig.success,
        title: "Reset link sent",
        description:
          "A password reset link has been sent to your email address",
      })

      await router.navigate({ to: "/login" })
    } catch (error) {
      displayErrorToast(error, {
        [HttpStatusCode.BadRequest]: {
          title: "Unrecognized email",
          description: "Please double-check your email address and try again",
        },
      })
    }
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
            placeholder="Enter your school e-mail"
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
