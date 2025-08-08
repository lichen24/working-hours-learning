import React, { useState } from "react"
import { HttpStatusCode, isAxiosError } from "axios"
import { Button, Flex, useToast } from "@chakra-ui/react"
import { useNavigate } from "@tanstack/react-router"
import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Route } from "@/routes/admin/profile.$profileId/change-password.tsx"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal.tsx"
import { TextInput } from "@/pages/admin/components/text-input.tsx"
import { toastBaseConfig } from "@/config/toast.ts"
import { userAPI } from "@/services/API/user.ts"
import { displayErrorToast } from "@/utils/toast-manager.ts"

export const ChangePassword = () => {
  const { user } = Route.useLoaderData()
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false)
  const [oldPassword, setOldPassword] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [passwordCopy, setPasswordCopy] = useState<string>("")
  const navigate = useNavigate()
  const toast = useToast()

  const resetPassword = async () => {
    if (password !== passwordCopy) {
      toast({
        ...toastBaseConfig.error,
        title: "Passwords do not match",
        description:
          "Please ensure both password fields are the same and try again",
      })
      setOpenConfirmationModal(false)
      return
    }

    try {
      await userAPI.updateProfile(user!.id, {
        NewPassword: password,
        OldPassword: oldPassword,
      })

      toast({
        ...toastBaseConfig.success,
        title: "Password updated",
        description: "Your password has been changed successfully",
      })

      navigate({
        to: "/admin/profile/$profileId",
        params: { profileId: user.id },
      })
    } catch (error) {
      if (isAxiosError(error)) {
        const response: {
          error: { issues?: { message: string }[] }
          message: string
        } = JSON.parse(error?.response?.request.response)
        const issues = response?.error?.issues
        if (issues) {
          for (const issue of issues) {
            toast({
              ...toastBaseConfig.error,
              title: "Password change failed",
              description: issue.message,
            })
          }
        } else if (response.message) {
          toast({
            ...toastBaseConfig.error,
            title: "Password change failed",
            description: response.message,
          })
        }
      } else {
        displayErrorToast(error, {
          [HttpStatusCode.BadRequest]: {
            title: "Password change failed",
            description:
              "Please ensure your new password meets the requirements and try again",
          },
        })
      }
      setOpenConfirmationModal(false)
    }
  }

  if (openConfirmationModal) {
    return (
      <ConfirmationModal
        closeModal={() => setOpenConfirmationModal(false)}
        title="Change Password"
        action="Change the password"
        onSave={resetPassword}
      />
    )
  }

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" mx="auto">
        <AdminHeader title="Password Change" />
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setOpenConfirmationModal(true)
          }}
        >
          <Flex direction="column" maxW="400px" ml={3}>
            <TextInput
              placeholder="Enter your current password"
              type="password"
              label="Current Password"
              value={oldPassword}
              isRequired={true}
              onChange={(event) => setOldPassword(event.target.value)}
            />
            <TextInput
              placeholder="Enter your new password"
              type="password"
              label="New Password"
              value={password}
              isRequired={true}
              onChange={(event) => setPassword(event.target.value)}
            />
            <TextInput
              placeholder="Re-enter your new password to confirm"
              type="password"
              label="Re-enter New Password"
              value={passwordCopy}
              isRequired={true}
              onChange={(event) => setPasswordCopy(event.target.value)}
            />
          </Flex>
          <Flex direction="row" gap={10} justify="center" mt="100px">
            <Button
              variant="blue"
              w={{ sm: "150px", md: "200px" }}
              h="50px"
              type="submit"
            >
              Save
            </Button>
            <Button
              variant="white"
              w={{ sm: "150px", md: "200px" }}
              h="50px"
              onClick={() =>
                navigate({
                  to: "/admin/profile/$profileId",
                  params: { profileId: user.id },
                })
              }
            >
              Cancel
            </Button>
          </Flex>
        </form>
      </Flex>
    </AdminLayout>
  )
}
