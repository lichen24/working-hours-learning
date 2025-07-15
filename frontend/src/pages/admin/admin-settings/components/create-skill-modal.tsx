import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { InputField } from "@/pages/admin/components/text-input"
import { skillAPI } from "@/services/API/skill"
import { SkillType } from "@/types/skill/enums"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, useToast } from "@chakra-ui/react"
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
    <Box>
      <AdminModal
        closeModal={() => closeModal(false)}
        heading="Add Skill"
        contentGap="3rem"
        mb="0"
        modalContent={
          <>
            <InputField
              placeholder="Enter Skill Name"
              type="text"
              label="Skill Name"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              w="50%"
              isRequired
            />

            {/* Skill Type Selection */}
            <Box>
              <TextFieldLabel label="Select Skill Type" />
              <SkillInputField
                skillType={skillType}
                onSkillChange={(value) => setSkillType(value)}
              />
            </Box>
          </>
        }
        onSave={() => {
          handleSave()
        }}
        isDisabled={skillName.trim() ? false : true}
      />
    </Box>
  )
}
