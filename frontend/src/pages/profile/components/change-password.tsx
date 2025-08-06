import { ErrorMessage } from "@/components/error-message"
import { PageContainer } from "@/components/page-container"
import { TextInput } from "@/components/text-input"
import { toastBaseConfig } from "@/config/toast"
import { Route } from "@/routes/_auth/profile.$profileId/change-password"
import { userAPI } from "@/services/API/user"
import { Box, Button, Divider, Flex, Text, useToast } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { AxiosError } from "axios"
import { useState } from "react"
import { ProfileBackground } from "./profile-background"

export const ChangePassword = () => {
  const toast = useToast()
  const { user } = Route.useLoaderData()
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState("")
  const [openError, setOpenError] = useState(false)
  const [errorTitle, setErrorTitle] = useState("")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const closeError = () => {
    setOpenError(false)
    setErrorMessage("")
    setErrorTitle("")
  }

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      setErrorTitle("Password Mismatch")
      setErrorMessage(
        "Please ensure the new password and confirmation password are the same"
      )
      setOpenError(true)
      return
    }

    try {
      await userAPI.updateProfile(user!.id, {
        NewPassword: newPassword,
        OldPassword: currentPassword,
      })

      toast({
        ...toastBaseConfig.success,
        title: "Password updated",
        description: "Your password has been changed successfully",
      })

      router.history.back()
    } catch (error) {
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data?.message

        if (errorMessage.includes("validation failed")) {
          setErrorTitle("Password is too weak")
          setErrorMessage(
            "Please ensure the new password is at least 8 characters long and includes a mix of letters, numbers, and special characters"
          )
          setOpenError(true)
        } else if (errorMessage.includes("Incorrect password")) {
          setErrorTitle("Incorrect password")
          setErrorMessage("The current password you entered is incorrect")
          setOpenError(true)
        } else {
          setErrorTitle("Error updating password")
          setErrorMessage("Something went wrong, please try again later")
          setOpenError(true)
        }
      }
    }
  }

  const handleCancel = () => {
    router.history.back()
  }

  return (
    <PageContainer>
      <ProfileBackground profile={user} />
      <Box
        border="1px solid"
        borderColor="gray.200"
        // p="8"
        w="100%"
        maxW="1520px"
        mx="auto"
        boxShadow="sm"
      >
        <Divider borderColor="gray.200" w="100%" mt="100px" />
        <Box
          mt="8"
          w="100%"
          px={{ base: "4", md: "16" }}
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
        >
          <Text fontSize="2xl" fontWeight="medium">
            Change Password
          </Text>

          <TextInput
            placeholder="Enter your current password"
            type="password"
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            isRequired
            bg="#f0f0f0"
            w="30%"
          />
          <TextInput
            placeholder="Enter your new password"
            type="password"
            label="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            isRequired
            bg="#f0f0f0"
            w="30%"
          />
          <TextInput
            placeholder="Re-enter your new password to confirm"
            type="password"
            label="Re-enter New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            isRequired
            bg="#f0f0f0"
            w="30%"
          />
        </Box>

        <Flex m="8" gap="4" alignItems="center" justifyContent="center">
          <Button
            backgroundColor="firma.main"
            width="200px"
            height="56px"
            onClick={handleSave}
            disabled={!currentPassword || !newPassword || !confirmPassword}
          >
            Save
          </Button>
          <Button
            variant="outline"
            borderColor="gray.300"
            backgroundColor="white"
            textColor="black"
            width="200px"
            height="56px"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </Flex>
      </Box>

      {openError && (
        <ErrorMessage
          title={errorTitle}
          description={errorMessage}
          closeModal={closeError}
          w="90%"
        />
      )}
    </PageContainer>
  )
}
