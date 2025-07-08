import { Button, Flex } from "@chakra-ui/react"
import { AdminHeader } from "../../components/admin-header"
// TODO: implement the actual functionality for these buttons
export const ProjectsHeader = () => {
  const handleCreateProject = () => {
    console.log("Create Project")
  }
  const handleApplicationDeadline = () => {
    console.log("ProjectDL")
  }
  const handleProjectApplications = () => {
    console.log("Project Applications")
  }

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
        <Button onClick={handleCreateProject}>Create Project</Button>
      </Flex>
    </Flex>
  )
}
