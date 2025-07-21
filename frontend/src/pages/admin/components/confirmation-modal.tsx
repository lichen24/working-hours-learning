import { Box, Text } from "@chakra-ui/react"
import { AdminModal } from "./admin-modal"

interface Props {
  closeModal: (value: boolean) => void
  onSave: () => void
  title: string
  action: string
  subject?: string
  color?: string
  isLoading?: boolean
}

export const ConfirmationModal = ({
  closeModal,
  onSave,
  action,
  subject,
  title,
  color = "firma.main",
  isLoading,
}: Props) => {
  return (
    <AdminModal
      closeModal={closeModal}
      heading={title}
      headingColor={color}
      modalContent={
        <Box textAlign="center">
          <Text fontSize="2xl">
            Are you sure , you want to{" "}
            <Text as="span" color={color} fontWeight="bold">
              {action}{" "}
            </Text>
            {subject} ?
          </Text>
        </Box>
      }
      onSave={onSave}
      centerContent
      centerHeading
      isLoading={isLoading}
    />
  )
}
