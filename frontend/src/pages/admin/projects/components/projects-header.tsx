import { Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
import { AdminHeader } from "../../components/admin-header"
import { CreateProjectModal } from "./create-project-modal"
export const ProjectsHeader = () => {
  const handleApplicationDeadline = () => {
    console.log("ProjectDL")
  }
  const handleProjectApplications = () => {
    console.log("Project Applications")
  }
  const [openModal, setOpenModal] = useState(false)

  return (
    <Flex alignItems="center" justifyContent="space-between" mb={4}>
      <AdminHeader title="Projects" />
      <Flex gap={4}>
        <Button onClick={handleApplicationDeadline}>
          Application Deadline
        </Button>
        <Button onClick={handleProjectApplications}>
          Project Applications
        </Button>
        <Button onClick={() => setOpenModal(true)}>
          {openModal && <CreateProjectModal closeModal={setOpenModal} />}Create
          Project
        </Button>
      </Flex>
    </Flex>
  )
}
