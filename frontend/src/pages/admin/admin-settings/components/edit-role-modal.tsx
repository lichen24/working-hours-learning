import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { DropdownMenu } from "@/pages/admin/components/dropdown-menu"
import { TextInput } from "@/pages/admin/components/text-input"
import { roleAPI } from "@/services/API/role"
import { RoleType } from "@/types/role/enums"
import { Role } from "@/types/role/response"
import { Box, useMediaQuery, useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { DeleteRoleModal } from "./delete-role-modal"

interface RoleProps {
  setEditRoleModalOpen: (value: boolean) => void
  selectedRole: Role
}

const roleTypeConfig = {
  [RoleType.SM]: { text: "Scrum master" },
  [RoleType.DEVELOPER]: { text: "Developer" },
  [RoleType.DESIGNER]: { text: "Designer" },
  [RoleType.MENTOR]: { text: "Mentor" },
  [RoleType.SOME]: { text: "Some" },
  [RoleType.MARKETING]: { text: "Marketing" },
  [RoleType.QA]: { text: "Quality assurance" },
}

export const EditRoleModal = ({
  setEditRoleModalOpen,
  selectedRole,
}: RoleProps) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [role, setRole] = useState(selectedRole.name)
  const [type, setType] = useState<RoleType>(selectedRole.type)
  const [openConfirmModal, setOpenConfirmModal] = useState(false)
  const [openDeleteModal, setOpenDeleteModal] = useState(false)
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")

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
        size={isBigScreen ? "4xl" : "2xl"}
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
              options={roleTypeConfig}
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
        isDisabled={role.trim() && type ? false : true}
      />
    </Box>
  )
}
