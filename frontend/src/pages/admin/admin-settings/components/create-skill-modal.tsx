import { toastBaseConfig } from "@/config/toast"
import { skillAPI } from "@/services/API/skill"
import { SkillType } from "@/types/skill/enums"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Button,
  Divider,
  Heading,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useToast,
} from "@chakra-ui/react"
import { HttpStatusCode } from "axios"
import { useState } from "react"
import { SkillInputField, TextFieldLabel } from "./input-field"

interface Props {
  closeModal: (value: boolean) => void
}

export const CreateSkillModal = ({ closeModal }: Props) => {
  const toast = useToast()

  const [skillName, setSkillName] = useState("")
  const [skillType, setSkillType] = useState(SkillType.SOFTSKILL)

  const handleSave = async () => {
    try {
      await skillAPI.create({ name: skillName, type: skillType })

      closeModal(false)

      toast({
        ...toastBaseConfig.success,
        title: "Skill created",
        description: "The skill has been created successfully",
      })
    } catch (error) {
      displayErrorToast(error, {
        [HttpStatusCode.Conflict]: {
          title: "Duplicate skill",
          description: "Please choose a different skill name",
        },
      })
    }
  }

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
            Add Skill
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          {/* Skill Name Input */}
          <Box mt="2">
            <TextFieldLabel label="Skill Name" />
            <Input
              placeholder="Enter Skill Name"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              bg="#F5F7FA"
              border="1px solid #EBEDF0"
              borderRadius="16px"
              fontSize="16px"
              h="52px"
              w="100%"
              pl="20px"
              _placeholder={{ color: "#AEB4BD" }}
              mb="10px"
              lineHeight="24px"
              fontWeight="500"
            />
          </Box>

          {/* Skill Type Selection */}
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
            <Button w="120px" h="48px" onClick={handleSave}>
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
