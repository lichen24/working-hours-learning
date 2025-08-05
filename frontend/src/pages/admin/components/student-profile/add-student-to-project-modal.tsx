import { toastBaseConfig } from "@/config/toast.ts"
import { AdminModal } from "../admin-modal.tsx"
import { ConfirmationModal } from "../confirmation-modal.tsx"
import { projectAPI } from "@/services/API/project.ts"
import { Project } from "@/types/project/response.ts"
import { User } from "@/types/user/response.ts"
import { useToast } from "@chakra-ui/react"
import { useState } from "react"
import { PositionMenu, ProjectMenu } from "./add-student-to-project-menus.tsx"

interface Props {
  closeModal: (value: boolean) => void
  studentData: User
}

export const AddStudentToProjectModal = ({
  closeModal,
  studentData,
}: Props) => {
  const toast = useToast()
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [selectedRoleId, setSelectedRoleId] = useState("")
  const studentId = studentData.id

  const addStudentToProject = async () => {
    const data = { userId: studentId, roleId: selectedRoleId }
    try {
      await projectAPI.addStudentToProject(selectedProject!.id, data)

      closeModal(false)
      toast({
        ...toastBaseConfig,
        title: "Student added to project",
        description: "Student has been added to the project succesfully.",
        status: "success",
      })
    } catch (error) {
      console.error("Failed to add student to project:", error)
    }
  }

  if (openConfirmationModal) {
    return (
      <ConfirmationModal
        closeModal={() => setOpenConfirmationModal(false)}
        title="Add to Project"
        action="add this student to the project"
        onSave={addStudentToProject}
      />
    )
  }

  return (
    <AdminModal
      closeModal={closeModal}
      heading="Add to Project"
      contentGap="1.3rem"
      px="1%"
      modalContent={
        <>
          <ProjectMenu setSelectedProject={setSelectedProject} />
          <PositionMenu
            selectedProject={selectedProject}
            setSelectedRole={setSelectedRole}
            setSelectedRoleId={setSelectedRoleId}
          />
        </>
      }
      onSave={() => setOpenConfirmationModal(true)}
      mb="0.5rem"
      isDisabled={!selectedProject || !selectedRole}
    />
  )
}
