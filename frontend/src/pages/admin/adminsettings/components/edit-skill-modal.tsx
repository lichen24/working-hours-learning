import React, { useState } from "react"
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
} from "@chakra-ui/react"
import { InputField, SkillInputField, TextFieldLabel } from "./input-field"
import { SkillType } from "@/types/skill/enums"

interface Props {
  closeModal: (value: boolean) => void
}

export const EditSkillModal = ({ closeModal }: Props) => {
  const [skillType, setSkillType] = useState(SkillType.SOFTSKILL)

  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="700px" h="540px" p="20px">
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
            Edit Skill
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          <InputField
            placeholder="Enter Skill Name"
            type="text"
            label="Skill Name"
            width="100%"
          />
          <Box mt="20px">
            <TextFieldLabel label="Select Skill Type" />
            <SkillInputField
              skillType={skillType}
              onSkillChange={(value) => setSkillType(value)}
            />
          </Box>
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
