// src/pages/admin/adminsettings/components/create-role-modal.tsx
import {
  Heading,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  Button,
  Divider,
  Box,
  Flex,
} from "@chakra-ui/react"
import { InputField } from "./input-field"

interface Props {
  closeModal: (value: boolean) => void
}

export const CreateRoleModal = ({ closeModal }: Props) => {
  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="700px" h="500px" p="20px">
        <ModalHeader mt="30px">
          <ModalCloseButton
            m="30px 20px 0 0"
            bg="#EA3C3C"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading fontSize="30px" lineHeight="40px">
            Add Role
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          <InputField
            placeholder="Enter Role Name"
            type="text"
            label="Role Name"
            width="100%"
          />
          <InputField
            placeholder="Enter Skill Name"
            type="text"
            label="Skills(Optional)"
            width="100%"
          />
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Box mt="10px">
            <Button w="120px" h="48px">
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
