import { toastBaseConfig } from "@/config/toast"
import { eventAPI } from "@/services/API/event"
import { Event } from "@/types/event/response"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Button,
  Text as ChakraText,
  Divider,
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useToast,
} from "@chakra-ui/react"

interface Props {
  event: Event
  closeModal: (value: boolean) => void
  reloadEvents: () => void
}

export const DeleteEventModal = ({
  event,
  closeModal,
  reloadEvents,
}: Props) => {
  const toast = useToast()

  const handleDelete = async () => {
    try {
      await eventAPI.deleteById(event.id)

      reloadEvents()
      closeModal(false)

      toast({
        ...toastBaseConfig.success,
        title: "Event deleted",
        description: "The event was deleted successfully",
      })
    } catch (error) {
      displayErrorToast(error, null)
    }
  }

  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="none" p={6} maxW="680px" h="320px">
        <ModalHeader
          textAlign="center"
          fontSize="30px"
          color="#FF4D4F"
          fontWeight="800"
        >
          Delete Event
        </ModalHeader>
        <ModalCloseButton />
        <Divider w="100%" my={2} />

        <ModalBody
          textAlign="center"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flex="1"
        >
          <ChakraText fontSize="24px">
            Are you sure, you want to{" "}
            <span style={{ color: "#FF4D4F", fontWeight: "bold" }}>Delete</span>{" "}
            this event?
          </ChakraText>
        </ModalBody>

        <Divider w="100%" my={2} />

        <ModalFooter justifyContent="center">
          <Flex gap="20px">
            <Button w="120px" h="48px" onClick={handleDelete}>
              Save
            </Button>
            <Button
              w="120px"
              h="48px"
              variant="white"
              onClick={() => closeModal(false)}
            >
              Cancel
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
