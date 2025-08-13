import {
  Box,
  Button,
  Divider,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { CustomFileUpload } from "./custom-image-upload"

import {
  modalStyles as styles,
  useCreateEventTypeModal,
} from "./create-event-type-modal-styles"

interface Props {
  closeModal: (value: boolean) => void
  reloadEvents: () => void
}

export const CreateEventTypeModal = ({ closeModal, reloadEvents }: Props) => {
  const {
    eventTypeData,
    setEventTypeData,
    events,
    handleSubmit,
    handleChange,
  } = useCreateEventTypeModal()

  const handleSubmitAndReload = async () => {
    await handleSubmit(closeModal)
    reloadEvents()
  }

  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent
        borderRadius="none"
        maxW="700px"
        p="20px"
        maxH="90vh"
        height="auto"
        overflow="hidden"
      >
        <ModalHeader mt="20px">
          <ModalCloseButton />
          <Heading fontSize="30px">Create Event Type</Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          <Box mb="15px" key="name">
            <Text {...styles.header}>
              Name
              <Text as="span" color="red">
                *
              </Text>
            </Text>
            <Textarea
              rows={1}
              resize={"none"}
              placeholder={`Enter new event type`}
              _placeholder={{ color: "#AEB4BD" }}
              name="name"
              value={(eventTypeData as any)["name"]}
              onChange={handleChange}
              {...styles.input}
            />
          </Box>

          <Box key="image">
            <Text {...styles.header}>Image</Text>
            <CustomFileUpload
              onFileChange={(file) =>
                setEventTypeData((prev) => ({ ...prev, image: file }))
              }
            />
          </Box>

          <Box>
            <Text {...styles.header}>
              <br></br>Currently existing event types:
            </Text>
            {events.map((existing_event) => (
              <Text key={existing_event.id}>{existing_event.name}</Text>
            ))}
          </Box>
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Box mt="10px">
            <Button w="120px" h="48px" onClick={handleSubmitAndReload}>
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
          </Box>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
