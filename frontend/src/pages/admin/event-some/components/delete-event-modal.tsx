import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  Button,
  Divider,
  Text as ChakraText,
  Flex,
} from "@chakra-ui/react"
import { Event } from "@/types/event"
import { eventServices } from "@/services/API/event-some"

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
  const handleDelete = async () => {
    try {
      await eventServices.deleteEvent(event.id)
      reloadEvents()
      closeModal(false)
    } catch (error) {
      console.error("Failed to delete event:", error)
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
