import { TextInput } from "@/components/text-input"
import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { roleAPI } from "@/services/API/role"
import type { Role } from "@/types/role/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { DeleteRoleModal } from "./delete-role-modal"

interface DropdownMenuItem {
  text: string
  textColor?: string
}

interface RoleProps {
  setEditRoleModalOpen: (value: boolean) => void
  selectedRole: Role
}

export const EditRoleModal = ({
  setEditRoleModalOpen,
  selectedRole,
}: RoleProps) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [role, setRole] = useState(selectedRole.name)
  const [type, setType] = useState(selectedRole.type)
  const [openConfirmModal, setOpenConfirmModal] = useState(false)
  const [openDeleteModal, setOpenDeleteModal] = useState(false)
  const {
    data: roleTypesData,
    isError,
    error,
  } = useQuery({
    queryKey: ["roleTypes"],
    queryFn: () => roleAPI.getAllRoleTypes(),
  })

  const roleTypes: Record<string, DropdownMenuItem> = (
    roleTypesData ?? []
  ).reduce(
    (acc, type) => {
      acc[type.name] = { text: type.name }
      return acc
    },
    {} as Record<string, DropdownMenuItem>
  )

  useEffect(() => {
    if (isError && error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description:
          "Failed to load role types. Please refresh the page to try again.",
      })
    }
  }, [isError, error])

  const editRole = async () => {
    try {
      await roleAPI.updateById(selectedRole.id, {
        name: role,
        type: type,
      })

      queryClient.invalidateQueries({
        queryKey: ["roles"],
      })
      setEditRoleModalOpen(false)
      toast({
        ...toastBaseConfig.success,
        title: "Role updated",
        description: "The role was updated successfully",
      })
    } catch (error) {
      console.error("Error updating role: ", error)
    }
  }

  if (openDeleteModal) {
    return (
      <DeleteRoleModal
        setDeleteRoleModalOpen={setOpenDeleteModal}
        selectedRole={selectedRole}
        setEditRoleModalOpen={setEditRoleModalOpen}
      />
    )
  }

  if (openConfirmModal) {
    return (
      <ConfirmationModal
        closeModal={setOpenConfirmModal}
        onSave={editRole}
        title="Edit Role"
        action="Edit"
        subject="this role"
      />
    )
  }

  return (
    <Box>
      <AdminModal
        closeModal={() => setEditRoleModalOpen(false)}
        heading="Edit Role"
        deleteButton
        contentGap="1.5rem"
        mb="1rem"
        px="1%"
        modalContent={
          <>
            <TextInput
              placeholder="Enter Role Name"
              type="text"
              label="Role Name"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              w="50%"
              isRequired
              mt="0"
            />

            <DropdownMenu
              options={roleTypes}
              selectedKey={type}
              onSelect={(type) => setType(type)}
              bg="gray.50"
              label="Role Type"
              labelOnTop
              required
              borderRadius="2xl"
              w="50%"
              matchWidth
              closeOnSelect
            />
          </>
        }
        onSave={() => {
          setOpenConfirmModal(true)
        }}
        onDelete={() => {
          setOpenDeleteModal(true)
        }}
        isDisabled={!(role.trim() && type)}
      />
    </Box>
  )
}
