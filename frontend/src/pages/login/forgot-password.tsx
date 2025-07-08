import { IconInput } from "@/components/icon-input"
import { toastBaseConfig } from "@/config/toast"
import { userAPI } from "@/services/API/user"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Button,
  Flex,
  Link,
  Text,
  useMediaQuery,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { HttpStatusCode } from "axios"
import { useState } from "react"
import EmailIcon from "../../assets/sms.png"
import { LoginHeader } from "./components/loginHeader"
import { LoginImg } from "./components/loginImg"

export const ForgotPassword = () => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")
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
    <Box bg="white" minH="100vh">
      <Flex w="full">
        <LoginImg />

        <Flex
          alignItems="center"
          justifyContent="center"
          zIndex="10"
          /* If the box is going to be centered, use w="full" only */
          w={isBigScreen ? "30%" : "full"}
          h={isBigScreen ? "910px" : "full"}
          minH={isBigScreen ? "910px" : "100vh"}
        >
          <Flex
            bg="white"
            borderColor="gray.200"
            borderWidth="1px"
            color="firma.shade"
            textAlign="center"
            fontWeight="medium"
            minH="35rem"
            minW="32rem"
            justifyContent="center"
            alignItems="center"
          >
            <Flex w="85%" flexDir="column">
              <LoginHeader forgotPassword maxW="full" />
              <IconInput
                placeholder="Enter your school e-mail"
                type="email"
                label="E-mail"
                icon={EmailIcon}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isRequired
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

              <Text mt="5%">
                Already have an account?{" "}
                <Link href="/login" color="firma.main" textDecor="underline">
                  Login
                </Link>
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  )
}
