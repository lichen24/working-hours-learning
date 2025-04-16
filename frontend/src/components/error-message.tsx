import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Box,
  Heading,
  Divider,
} from "@chakra-ui/react"

interface Props {
  title: string
  description: string
  closeModal: (value: boolean) => void
}

export const ErrorMessage = ({ title, description, closeModal }: Props) => {
  return (
    <Box>
      <Modal isOpen={true} onClose={() => closeModal(false)} isCentered>
        <ModalOverlay bg="blackAlpha.600" />
        <ModalContent borderRadius="20px" maxW="680px" h="320px" p="20px">
          <ModalHeader w="100%" textAlign="center">
            <ModalCloseButton
              bg="#EA3C3C"
              border="0"
              color="white"
              _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
              _focus={{ bg: "#EA3C3C" }}
            />
            <Heading fontSize="30px" lineHeight="40px" color="firma.red">
              {title}
            </Heading>
            <Divider my="15px" />
          </ModalHeader>

          <ModalBody w="100%" textAlign="center" fontSize="24px">
            {description}
          </ModalBody>

          <ModalFooter>
            <Divider />
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}
