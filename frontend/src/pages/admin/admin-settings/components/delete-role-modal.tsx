import { ErrorMessage } from "@/components/error-message"
import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { roleAPI } from "@/services/API/role"
import { Role } from "@/types/role/response"
import { Box, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useState } from "react"

interface RoleProps {
  setDeleteRoleModalOpen: (value: boolean) => void
  setEditRoleModalOpen?: (value: boolean) => void
  selectedRole: Role
}

export const DeleteRoleModal = ({
  setDeleteRoleModalOpen,
  setEditRoleModalOpen,
  selectedRole,
}: RoleProps) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [openErrorModal, setOpenErrorModal] = useState(false)

  if (openErrorModal) {
    return (
      <ErrorMessage
        title="Unable to delete role"
        description="This role cannot be deleted because it is currently assigned to a project"
        closeModal={() => setOpenErrorModal(false)}
        w="80%"
      />
    )
  }

  const deleteRole = async () => {
    try {
      await roleAPI.deleteById(selectedRole.id, { roleId: selectedRole.id })

      setDeleteRoleModalOpen(false)
      queryClient.invalidateQueries({
        queryKey: ["roles"],
      })
      if (setEditRoleModalOpen) {
        setEditRoleModalOpen(false)
      }
      toast({
        ...toastBaseConfig.success,
        title: "Role deleted",
        description: "The role was deleted successfully",
      })
    } catch (error) {
      if (error instanceof AxiosError) {
        const errorCode = error.response?.status

        if (errorCode === 409) {
          setOpenErrorModal(true)
        }
      }
      console.error("Error deleting role: ", error)
    }
  }

  return (
    <Box>
      <ConfirmationModal
        closeModal={() => setDeleteRoleModalOpen(false)}
        onSave={deleteRole}
        title="Delete Role"
        action="Delete"
        subject="this role"
        color="firma.red"
      />
    </Box>
  )
}
