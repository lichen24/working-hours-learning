import { toastBaseConfig } from "@/config/toast"
import { userAPI } from "@/services/API/user"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Button,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { HttpStatusCode } from "axios"
import { useState } from "react"
import { PageContainer } from "../../../components/page-container"
import { Route } from "../../../routes/_auth/profile.$profileId/change-password"
import { ProfileBackground } from "./profile-background"

/*
TODO: this page needs to be refactored

it should tell the user what the requirements are for a strong password,
as well as validating it and giving the user visual feedback,
if the password is not strong enough
*/
export const ChangePassword = () => {
  const toast = useToast()
  const { user } = Route.useLoaderData()
  const router = useRouter()

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        ...toastBaseConfig.error,
        title: "Passwords do not match",
        description:
          "Please ensure both password fields are the same and try again",
      })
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
      displayErrorToast(error, {
        [HttpStatusCode.BadRequest]: {
          title: "Password change failed",
          description:
            "Please ensure your new password meets the requirements and try again",
        },
      })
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
          <Text fontSize="2xl" fontWeight="bold" mb="6">
            Change Password
          </Text>

          <VStack spacing="4" width="100%" align="flex-start">
            <FormControl isRequired>
              <FormLabel>Current Password</FormLabel>
              <Input
                type="password"
                placeholder="Enter your current password"
                value={currentPassword}
                width="100%"
                maxW="500px"
                borderRadius="40px"
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>New Password</FormLabel>
              <Input
                type="password"
                placeholder="Enter your new password"
                value={newPassword}
                width="100%"
                maxW="500px"
                borderRadius="40px"
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Re-enter New Password</FormLabel>
              <Input
                type="password"
                placeholder="Re-enter your new password to confirm"
                width="100%"
                maxW="500px"
                borderRadius="40px"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </FormControl>
          </VStack>
        </Box>

        <Flex m="8" gap="4" alignItems="center" justifyContent="center">
          <Button
            backgroundColor="firma.main"
            width="200px"
            height="56px"
            onClick={handleSave}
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
    </PageContainer>
  )
}
