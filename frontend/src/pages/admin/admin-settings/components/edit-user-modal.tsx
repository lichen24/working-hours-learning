import { TextInput } from "@/components/text-input"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { userAPI } from "@/services/API/user.ts"
import { Account } from "@/types/user/response"
import { Box, Flex } from "@chakra-ui/react"
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { useState } from "react"
import { DropdownMenu } from "../../components/dropdown-menu"

interface UserProps {
  setEditUserModalOpen: (value: boolean) => void
  selectedUser: Account
}

export const EditUserModal = ({
  setEditUserModalOpen,
  selectedUser,
}: UserProps) => {
  const [firstName, setFirstName] = useState(selectedUser.user?.firstName)
  const [lastName, setLastName] = useState(selectedUser.user?.lastName)
  const [openConfirmModal, setOpenConfirmModal] = useState(false)
  const [openDeleteModal, setOpenDeleteModal] = useState(false)
  const [role, setRole] = useState(selectedUser.privilege)

  const queryClient = useQueryClient()

  const { data: privileges } = useQuery({
    queryKey: ["course"],
    queryFn: () => userAPI.getPrivileges(),
    placeholderData: keepPreviousData,
  })

  const userRoles =
    privileges?.reduce(
      (acc, key) => {
        if (key !== "SUPERADMIN" && key !== "TEACHER") {
          acc[key] = { text: key }
        }
        return acc
      },
      {} as Record<string, { text: string }>
    ) ?? {}

  const editUser = async () => {
    let updated = false

    if (
      lastName !== selectedUser.user.lastName ||
      firstName !== selectedUser.user.firstName
    ) {
      await userAPI.updateProfile(selectedUser.id, { firstName, lastName })
      updated = true
    }
    if (role !== selectedUser.privilege) {
      await userAPI.updatePrivilege(selectedUser.id, role)
      updated = true
    }

    if (updated) {
      await queryClient.invalidateQueries({ queryKey: ["users"] })
    }

    setEditUserModalOpen(false)
  }

  // TODO: Functionality
  const deleteUser = () => {
    setEditUserModalOpen(false)
  }

  if (openConfirmModal) {
    return (
      <ConfirmationModal
        closeModal={setOpenConfirmModal}
        onSave={editUser}
        title="Edit User"
        action="Edit"
        subject="this user"
      />
    )
  }

  if (openDeleteModal) {
    return (
      <ConfirmationModal
        closeModal={setOpenDeleteModal}
        onSave={deleteUser}
        title="Delete User"
        action="Delete"
        subject="this user"
        color="firma.red"
      />
    )
  }

  return (
    <Box>
      <AdminModal
        closeModal={() => setEditUserModalOpen(false)}
        heading="Edit User"
        contentGap="2.5rem"
        modalContent={
          <>
            <Flex gap="5%">
              <TextInput
                placeholder="Enter First Name"
                type="text"
                label="First Name"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value)
                }}
                w="50%"
                isRequired
              />

              <TextInput
                placeholder="Enter Last Name"
                type="text"
                label="Last Name"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value)
                }}
                w="50%"
                isRequired
              />
            </Flex>

            <DropdownMenu
              options={userRoles}
              onSelect={(val) => {
                setRole(val)
              }}
              selectedKey={role}
              bg="gray.50"
              label="Privilege"
              labelOnTop
              required
              borderRadius="2xl"
              w="40%"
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
        isDisabled={
          role.trim() && firstName!.trim() && lastName!.trim() ? false : true
        }
      />
    </Box>
  )
}
