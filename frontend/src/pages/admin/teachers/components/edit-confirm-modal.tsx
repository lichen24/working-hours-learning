import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react"

interface EditTeacherModalProps {
  isOpen: boolean
  onClose: () => void
  onEdit: () => Promise<void>
}

export const EditTeacherModal = ({
  isOpen,
  onClose,
  onEdit,
}: EditTeacherModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose} isCentered>
    <ModalOverlay />
    <ModalContent maxW="420px">
      <ModalHeader
        color="blue.500"
        fontWeight="bold"
        fontSize="2xl"
        textAlign="center"
      >
        Edit Teacher
      </ModalHeader>
      <ModalCloseButton />
      <Divider />
      <ModalBody textAlign="center" py={6}>
        <Text>
          Are you sure you want to{" "}
          <Text as="span" color="blue.500" fontWeight="bold">
            Change
          </Text>{" "}
          this admin’s role?
        </Text>
      </ModalBody>
      <ModalFooter justifyContent="center">
        <Button colorScheme="blue" mr={3} onClick={onEdit} w="100px" h="40px">
          Save
        </Button>
        <Button variant="outline" onClick={onClose} w="100px" h="40px">
          Cancel
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
)
