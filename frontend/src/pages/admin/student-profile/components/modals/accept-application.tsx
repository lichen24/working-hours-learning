import { ErrorMessage } from "@/components/error-message"
import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { applicationAPI } from "@/services/API/application"
import { useToast } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useState } from "react"

interface Props {
  closeModal: () => void
  applicationId: string
  setOpenDetailsModal?: (open: boolean) => void
}

export const AcceptApplicationModal = ({
  closeModal,
  applicationId,
  setOpenDetailsModal,
}: Props) => {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [openErrorModal, setOpenErrorModal] = useState(false)

  if (openErrorModal) {
    return (
      <ErrorMessage
        closeModal={() => setOpenErrorModal(false)}
        title="Unable to accept application"
        description="There are no open positions in this project."
      />
    )
  }

  const acceptApplication = async () => {
    try {
      await applicationAPI.acceptById(applicationId)

      toast({
        ...toastBaseConfig,
        title: "Application accepted",
        description: "Application has been accepted.",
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
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data.message

        if (errorMessage.includes("No such record")) {
          setOpenErrorModal(true)
        }
      }
      console.error("Error accepting application:", error)
    }
  }

  return (
    <ConfirmationModal
      closeModal={() => closeModal()}
      onSave={acceptApplication}
      title="Accept Application"
      action="Accept"
      subject="this application"
      color="firma.green"
    />
  )
}
