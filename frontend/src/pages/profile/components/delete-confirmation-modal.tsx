import incorrect from "../../../assets/iconizer-close-circle.svg"
import { useToast } from "@chakra-ui/react"
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  Divider,
  ModalBody,
  ModalFooter,
  Button,
  Text,
  Image,
} from "@chakra-ui/react"

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
}: DeleteConfirmationModalProps) => {
  const toast = useToast()

  const handleDelete = () => {
    onConfirm()
    toast({
      title: "Project Deleted",
      description: "The project has been successfully deleted",
      status: "success",
      duration: 3000,
      isClosable: true,
    })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent minW="700px" borderRadius="0">
        <Image
          ml="auto"
          mr="20px"
          mt="15px"
          src={incorrect}
          onClick={onClose}
          boxSize="40px"
          color="#EA3C3C"
          cursor="pointer"
        />
        <ModalHeader
          color="#EA3C3C"
          fontWeight="1000"
          textAlign="center"
          mt="-30px"
        >
          Delete Project Application
        </ModalHeader>
        {/* <ModalCloseButton /> */}
        <Divider borderColor="gray.200" mx="auto" w="85%" mb="20px" />
        <ModalBody textAlign="center" fontSize="25px">
          <Text mb="20px">
            Are you sure you want to{" "}
            <Text as="span" fontWeight="bold" color="#EA3C3C">
              Delete
            </Text>{" "}
            this <br /> application ?
          </Text>
        </ModalBody>
        <Divider borderColor="gray.200" mx="auto" w="85%" />

        <ModalFooter display="flex" justifyContent="center" gap={4}>
          <Button
            colorScheme="firma.main"
            onClick={handleDelete}
            height="55px"
            minWidth="130px"
          >
            Delete
          </Button>
          <Button
            backgroundColor="white"
            onClick={onClose}
            height="55px"
            minWidth="130px"
          >
            <Text color="#6473FF">Cancel</Text>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
