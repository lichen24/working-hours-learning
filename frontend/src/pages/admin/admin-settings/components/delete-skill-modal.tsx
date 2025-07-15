import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { skillAPI } from "@/services/API/skill"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, useToast } from "@chakra-ui/react"
import { useState } from "react"

interface DeleteSkillModalProps {
  onClose: () => void
  skillId: string
  onDeleteSuccess: (deletedId: string) => void
}

export const DeleteSkillModal = ({
  onClose,
  skillId,
  onDeleteSuccess,
}: DeleteSkillModalProps) => {
  const toast = useToast()

  const [isLoading, setIsLoading] = useState(false)

  const handleDelete = async () => {
    setIsLoading(true)
    try {
      await skillAPI.deleteById(skillId)

      onDeleteSuccess(skillId)
      onClose()

      toast({
        ...toastBaseConfig.success,
        title: "Skill deleted",
        description: "The skill was deleted successfully",
      })
    } catch (error) {
      displayErrorToast(error, null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box>
      <ConfirmationModal
        closeModal={() => onClose()}
        onSave={handleDelete}
        title="Delete Skill"
        action="Delete"
        subject="this skill"
        color="firma.red"
        isLoading={isLoading}
      />
    </Box>
  )
}
