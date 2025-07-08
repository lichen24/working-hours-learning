import LockIcon from "@/assets/lock.png"
import { ErrorMessage } from "@/components/error-message"
import { IconInput } from "@/components/icon-input"
import { userAPI } from "@/services/API/user"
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
import { isAxiosError } from "axios"
import { useEffect, useState } from "react"
import { LoginHeader } from "./components/loginHeader"
import { LoginImg } from "./components/loginImg"

export const ResetPassword = () => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const isFilled = password && confirmPassword
  const isValid = password === confirmPassword
  const [openErrorMessage, setOpenErrorMessage] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [errorTitle, setErrorTitle] = useState("")
  const [token, setToken] = useState("")
  const toast = useToast()
  const router = useRouter()

  // Get reset password token
  useEffect(() => {
    const linkParams = new URLSearchParams(window.location.search)
    const token = linkParams.get("token")

    if (token) {
      setToken(token)
    } else {
      router.navigate({ to: "/login" })
    }
  })

  const ResetPassword = async () => {
    if (!isValid) {
      setErrorMessage("Passwords do not match.")
      setErrorTitle("Password Error")
      setOpenErrorMessage(true)
      return
    }

    try {
      await userAPI.resetPasswordWithToken({
        resetToken: token,
        newPassword: password,
      })
      toast({
        title: "Success",
        description: "Your password has been reset succesfully. Please log in.",
        status: "success",
        duration: 5000,
        isClosable: true,
      })
      router.navigate({ to: "/login" })
    } catch (error) {
      if (isAxiosError(error)) {
        const { response } = error

        if (response) {
          const {
            data: { error },
          } = response

          if (error?.name === "ZodError") {
            setErrorTitle("Password Error")
            setErrorMessage(
              "The password does not meet security requirements. Please ensure it is at least 8 characters long and includes a mix of letters, numbers, and special characters."
            )
          } else {
            setErrorTitle("Token Error")
            setErrorMessage(
              "Invalid or expired reset token. Please request a new password reset link."
            )
          }

          setOpenErrorMessage(true)
        }
      }
    }
  }

  return (
    <Box bg="white" p={isBigScreen ? "0" : "2%"} minH="100vh">
      <Flex w="full">
        <LoginImg />
        <Flex
          alignItems="center"
          justifyContent="center"
          zIndex="10"
          /* If the box is going to be centered, use w="full" only */
          w={isBigScreen ? "40%" : "full"}
          h={isBigScreen ? "910px" : "full"}
          minH={isBigScreen ? "910px" : "100vh"}
        >
          <Flex
            bg="white"
            borderColor="gray.200"
            borderWidth="1px"
            minH="37rem"
            minW="32rem"
          >
            <Flex
              alignItems="center"
              flexDirection="column"
              align="center"
              justify="center"
              w="100%"
              my="8%"
              mx="2%"
            >
              <LoginHeader mt="4%" resetPassword />

              <Flex w="80%" flexDirection="column" gap="0.5rem">
                <IconInput
                  placeholder="Enter your new password"
                  type="password"
                  label="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                  }}
                  icon={LockIcon}
                  isRequired
                />
                <IconInput
                  placeholder="Confirm your new password"
                  type="password"
                  label="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                  }}
                  icon={LockIcon}
                  isRequired
                />
              </Flex>

              <Button
                mt="8%"
                w="80%"
                p="5%"
                disabled={!isFilled}
                onClick={ResetPassword}
              >
                Reset Password
              </Button>

              <Flex gap="0.3rem" mt="4%" mb="5%" fontWeight="medium">
                <Text color="firma.shade">Already have an account?</Text>
                <Link color="firma.main" textDecor="underline" href="/login">
                  Login
                </Link>
              </Flex>

              {openErrorMessage && (
                <ErrorMessage
                  title={errorTitle}
                  description={errorMessage}
                  closeModal={() => setOpenErrorMessage(false)}
                />
              )}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  )
}
