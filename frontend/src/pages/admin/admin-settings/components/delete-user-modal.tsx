import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { Account } from "@/types/user/response"
import { Box } from "@chakra-ui/react"

interface RoleProps {
  setDeleteUserModalOpen: (value: boolean) => void
  selectedUser: Account
}

export const DeleteUserModal = ({
  setDeleteUserModalOpen,
  selectedUser,
}: RoleProps) => {
  // TODO: Functionality
  const deleteUser = () => {
    console.log("Delete user with ID:", selectedUser.id)
    setDeleteUserModalOpen(false)
  }

  return (
    <Box>
      <ConfirmationModal
        closeModal={() => setDeleteUserModalOpen(false)}
        onSave={deleteUser}
        title="Delete User"
        action="Delete"
        subject="this user"
        color="firma.red"
      />
    </Box>
  )
}
