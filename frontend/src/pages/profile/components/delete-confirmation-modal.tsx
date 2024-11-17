import { Button, Flex, Text, Box, IconButton, Image } from "@chakra-ui/react"
import { CloseIcon } from "@chakra-ui/icons"
import incorrect from "../../../assets/iconizer-close-circle.svg"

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
  if (!isOpen) return null

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      width="100vw"
      height="100vh"
      bg="rgba(0, 0, 0, 0.5)"
      display="flex"
      alignItems="center"
      justifyContent="center"
      zIndex="1000"
    >
      <Box
        bg="white"
        borderRadius="8px"
        p="20px"
        width="500px"
        textAlign="center"
      >
        <Image
          onClick={onClose}
          ml="auto"
          mt="-5px"
          src={incorrect}
          boxSize="25px"
          color="#EA3C3C"
          cursor="pointer"
        />
        <Flex mb="20px" mt="-10px">
          <Text
            textAlign="center"
            fontSize="lg"
            ml="90px"
            fontWeight="700"
            color="#EA3C3C"
          >
            Delete Project Application
          </Text>
        </Flex>
        <Text mb="20px">
          Are you sure you want to{" "}
          <Text as="span" fontWeight="bold" color="#EA3C3C">
            Delete
          </Text>{" "}
          this <br /> application ?
        </Text>
        <Flex justifyContent="center" gap="10px">
          <Button
            colorScheme="firma.blue"
            onClick={onConfirm}
            height="45px"
            minWidth="101px"
          >
            Save
          </Button>
          <Button
            backgroundColor="white"
            onClick={onClose}
            height="45px"
            minWidth="101px"
          >
            <Text color="#6473FF">Cancel</Text>
          </Button>
        </Flex>
      </Box>
    </Box>
  )
}
