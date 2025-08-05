import { Button, Flex } from "@chakra-ui/react"
import { useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { AdminHeader } from "../../components/admin-header"
import { ProjectModal } from "./project-modal"
import { SetApplicationDeadlineModal } from "./set-application-deadline-modal"

export const ProjectsHeader = () => {
  const navigate = useNavigate()

  const handleProjectApplications = () => {
    navigate({ to: "/admin/projects/applications" })
  }
  const [openModal, setOpenModal] = useState(false)
  const [openDeadlineModal, setOpenDeadlineModal] = useState(false)

  return (
    <Flex alignItems="center" justifyContent="space-between" mb={4}>
      <AdminHeader title="Projects" />
      <Flex gap={4}>
        <Button onClick={() => setOpenDeadlineModal(true)}>
          {openDeadlineModal && (
            <SetApplicationDeadlineModal closeModal={setOpenDeadlineModal} />
          )}
          Application Deadline
        </Button>
        <Button onClick={handleProjectApplications}>
          Project Applications
        </Button>
        <Button onClick={() => setOpenModal(true)}>
          {openModal && (
            <ProjectModal
              title={"Create a project"}
              closeModal={setOpenModal}
            />
          )}
          Create Project
        </Button>
      </Flex>
    </Flex>
  )
}
