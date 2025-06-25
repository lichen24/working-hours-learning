import { useAuth } from "@/hooks/use-auth"
import { userAPI } from "@/services/API/user"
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
import { useState } from "react"
import { PageContainer } from "../../../components/page-container"
import { Route } from "../../../routes/_auth/profile.$profileId/changepassword"
import { ProfileBackground } from "./profile-background"

export const ChangePassword = () => {
  const toast = useToast()
  const profile = Route.useLoaderData()
  const { user } = useAuth()

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords do not match.",
        status: "error",
        duration: 2000,
        isClosable: true,
      })
      return
    }

    // FIXME: Matteus - I will refactor this in @feat/graceful-errors
    try {
      if (!user?.id)
        throw new Error(
          "The user must be authenticated to update their profile."
        )

      await userAPI.updateProfile(user.id, {
        OldPassword: currentPassword,
        NewPassword: newPassword,
      })

      toast({
        title: "Password changed successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      })

      window.history.back()
    } catch {
      toast({
        title: "Failed to change password.",
        description: "An error occurred during the process.",
        status: "error",
        duration: 3000,
        isClosable: true,
      })
    }
  }

  const handleCancel = () => {
    window.history.back()
  }

  return (
    <PageContainer>
      <ProfileBackground profile={profile} />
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
