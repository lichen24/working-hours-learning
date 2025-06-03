import {
  Button,
  Divider,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react"

export const DeleteModal = () => {
  const closeModal = () => {
    console.log("TODO: implement close function")
  }

  return (
    <Modal isOpen={true} onClose={() => closeModal()}>
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="0px">
        <ModalHeader>
          <Heading
            fontFamily="poppins"
            fontWeight={800}
            size="30px"
            color="#EA3C3C"
            textAlign="center"
            marginTop="20px"
          >
            Delete Course
          </Heading>
          <ModalCloseButton color="white" bg="#EA3C3C" />
        </ModalHeader>

        <Divider />

        <ModalBody>
          <Text textAlign="center" fontWeight={400} size="24px" my="25px">
            Are you sure, you want to{" "}
            <Text as="span" color="#EA3C3C" fontWeight={700} size="24px">
              Delete
            </Text>{" "}
            this Course?
          </Text>
        </ModalBody>

        <Divider />

        <Flex justifyContent="center" my="10px" gap="16px">
          <Button bg="#EA3C3C" w="120px" h="48px">
            Save
          </Button>
          <Button
            variant="outline"
            color="#6473FF"
            borderColor="#6473FF"
            w="120px"
            h="48px"
          >
            Cancel
          </Button>
        </Flex>
      </ModalContent>
    </Modal>
  )
}
