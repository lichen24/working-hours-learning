import { toastBaseConfig } from "@/config/toast"
import { AdminModal } from "@/pages/admin/components/admin-modal"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { InputField } from "@/pages/admin/components/text-input"
import { skillAPI } from "@/services/API/skill"
import { Skill } from "@/types/skill/response"
import { Box, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { SkillInputField, TextFieldLabel } from "./input-field"

interface Props {
  setEditSkillModalOpen: (value: boolean) => void
  selectedSkill: Skill
  onDeleteSuccess: (deletedId: string) => void
  onUpdateSuccess: (updatedSkill: Skill) => void
}

export const EditSkillModal = ({
  setEditSkillModalOpen,
  selectedSkill,
  onDeleteSuccess,
  onUpdateSuccess,
}: Props) => {
  const toast = useToast()
  const [skill, setSkill] = useState(selectedSkill.name)
  const [skillType, setSkillType] = useState(selectedSkill.type)
  const [openConfirmModal, setOpenConfirmModal] = useState(false)
  const [openDeleteModal, setOpenDeleteModal] = useState(false)

  const editSkill = async () => {
    const updatedSkill = { ...selectedSkill, name: skill, type: skillType }

    try {
      await skillAPI.updateById(selectedSkill.id, updatedSkill)
      setEditSkillModalOpen(false)
      onUpdateSuccess(updatedSkill)

      toast({
        ...toastBaseConfig.success,
        title: "Skill updated",
        description: "The skill was updated successfully",
      })
    } catch (error) {
      console.error("Error updating skill:", error)
    }
  }

  const deleteSkill = async () => {
    try {
      await skillAPI.deleteById(selectedSkill.id)
      setEditSkillModalOpen(false)
      onDeleteSuccess(selectedSkill.id)

      toast({
        ...toastBaseConfig.success,
        title: "Skill deleted",
        description: "The skill was deleted successfully",
      })
    } catch (error) {
      console.error("Error deleting skill:", error)
    }
  }

  if (openConfirmModal) {
    return (
      <ConfirmationModal
        closeModal={setOpenConfirmModal}
        onSave={editSkill}
        title="Edit Skill"
        action="Edit"
        subject="this skill"
      />
    )
  }

  if (openDeleteModal) {
    return (
      <ConfirmationModal
        closeModal={setOpenDeleteModal}
        onSave={deleteSkill}
        title="Delete Skill"
        action="Delete"
        subject="this skill"
        color="firma.red"
      />
    )
  }

  return (
    <Box>
      <AdminModal
        closeModal={() => setEditSkillModalOpen(false)}
        heading="Edit Skill"
        deleteButton
        contentGap="3rem"
        mb="0"
        modalContent={
          <>
            <InputField
              placeholder="Enter Skill Name"
              type="text"
              label="Skill Name"
              value={skill}
              onChange={(e) => {
                setSkill(e.target.value)
              }}
              w="50%"
            />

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
          setOpenConfirmModal(true)
        }}
        onDelete={() => {
          setOpenDeleteModal(true)
        }}
      />
    </Box>
  )
}
