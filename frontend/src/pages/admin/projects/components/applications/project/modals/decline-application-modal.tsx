import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { applicationAPI } from "@/services/API/application"
import { useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"

interface Props {
  closeModal: () => void
  applicationId: string
  setOpenDetailsModal?: (open: boolean) => void
}

export const DeclineApplicationModal = ({
  closeModal,
  applicationId,
  setOpenDetailsModal,
}: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const declineApplication = async () => {
    try {
      await applicationAPI.declineById(applicationId)

      toast({
        ...toastBaseConfig,
        title: "Application declined",
        description: "Application has been declined.",
        status: "success",
      })
      queryClient.invalidateQueries({
        queryKey: ["applications"],
      })
      closeModal()
      if (setOpenDetailsModal) {
        setOpenDetailsModal(false)
      }
    } catch (error) {
      console.error("Failed to decline application:", error)
    }
  }

  return (
    <ConfirmationModal
      closeModal={() => closeModal()}
      onSave={declineApplication}
      title="Decline Application"
      action="Decline"
      subject="this application"
      color="firma.red"
    />
  )
}
