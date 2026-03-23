import type { ProjectMemberOnProject } from "@/types/project/response"
import { Box, FormControl, FormLabel, Select, Text } from "@chakra-ui/react"
import { useState } from "react"
import { AdminModal } from "../../components/admin-modal"

interface Props {
  member: ProjectMemberOnProject
  closeModal: (value: boolean) => void
  onRemoveRole: (roleId: string) => void
  isLoading: boolean
}

export const RemoveRolesModal = ({
  member,
  closeModal,
  onRemoveRole,
  isLoading,
}: Props) => {
  const activeRoles = member.roles.filter((r) => !r.leftAt)
  const singleRole = activeRoles.length === 1

  const [selectedRoleId, setSelectedRoleId] = useState(
    singleRole ? activeRoles[0].id : ""
  )
  const [confirming, setConfirming] = useState(singleRole)

  const selectedRole = activeRoles.find((r) => r.id === selectedRoleId)

  const handleCloseToDefaultView = () => {
    closeModal(false)
  }

  const handleCloseToPrevious = () => {
    if (confirming) {
      setConfirming(false)
      return
    }

    closeModal(false)
  }

  const handleSave = () => {
    if (confirming && selectedRoleId) {
      onRemoveRole(selectedRoleId)
    } else if (selectedRoleId) {
      setConfirming(true)
    }
  }

  if (confirming && selectedRole) {
    return (
      <AdminModal
        closeModal={closeModal}
        closeToPrevious={handleCloseToPrevious}
        closeToDefaultView={handleCloseToDefaultView}
        heading="Remove Role"
        headingColor="firma.main"
        centerHeading
        centerContent
        saveButtonText="Remove"
        onSave={handleSave}
        isLoading={isLoading}
        modalContent={
          <Box textAlign="center">
            <Text fontSize="2xl">
              Are you sure you want to{" "}
              <Text as="span" color="firma.main" fontWeight="bold">
                remove{" "}
              </Text>
              {selectedRole.name} from {member.firstName} {member.lastName}?
            </Text>
          </Box>
        }
      />
    )
  }

  return (
    <AdminModal
      closeModal={closeModal}
      closeToPrevious={handleCloseToPrevious}
      closeToDefaultView={handleCloseToDefaultView}
      heading={`Remove Role — ${member.firstName} ${member.lastName}`}
      saveButtonText="Save"
      onSave={handleSave}
      isDisabled={!selectedRoleId}
      isLoading={isLoading}
      modalContent={
        <Box>
          <FormControl isRequired>
            <FormLabel fontSize="md">Select a role to remove</FormLabel>

            <Select
              placeholder="Select role"
              value={selectedRoleId}
              onChange={(e) => setSelectedRoleId(e.target.value)}
            >
              {activeRoles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </Select>
          </FormControl>
        </Box>
      }
    />
  )
}
