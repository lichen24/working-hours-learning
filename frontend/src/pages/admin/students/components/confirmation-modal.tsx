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
} from "@chakra-ui/react"

interface Props {
  closeModal: (value: boolean) => void
  onSave: () => void
  title: string
  message: string
  w?: string
}

export const ConfirmationModal = ({
  closeModal,
  onSave,
  message,
  title,
  w,
}: Props) => {
  return (
    <Modal isOpen={true} onClose={() => closeModal(false)}>
      <ModalOverlay />
      <ModalContent borderRadius="0" maxW="680px" minH="320px" p="1rem">
        <ModalHeader>
          <ModalCloseButton
            m="0"
            bg="firma.red"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading fontSize="3xl" color="firma.main" textAlign="center">
            {title}
          </Heading>
          <Divider mt="2%" />
        </ModalHeader>

        <ModalBody
          display="flex"
          justifyContent="center"
          fontSize="2xl"
          textAlign="center"
          flexDirection="row"
          alignItems="center"
          w="full"
        >
          <Text w={w}>
            Are you sure you want to{" "}
            <Text as="span" color="firma.main" fontWeight="bold">
              {message}{" "}
            </Text>
            ?
          </Text>
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Box mt="3%" display="flex" gap="2%" w="full" justifyContent="center">
            <Button
              maxW="120px"
              w="100%"
              py="1.4rem"
              onClick={() => {
                onSave()
                closeModal(false)
              }}
            >
              Save
            </Button>
            <Button
              maxW="120px"
              w="100%"
              py="1.4rem"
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
