import { projectAPI } from "@/services/API/project"
import { AdminProjects } from "@/types/project/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import noteIcon from "../../../../assets/notes.png"
import { projectStatusTag } from "./project-status-tag"
import { projectTypeTag } from "./project-type-tag"

const projectQuery = {
  queryKey: ["projects"],
  queryFn: () => projectAPI.getAllAdmin(),
}
export const ProjectContents = () => {
  const { data: adminProjects = [] } = useQuery<AdminProjects[]>(projectQuery)
  return adminProjects.map((project, index) => {
    const languages = project.language
      .map((l) => l)
      .join(", ")
      .toUpperCase()
    return (
      <Tr key={project.id}>
        <Td>{index + 1}</Td>
        <Td>{project.name}</Td>
        <Td>{project.projectManagers}</Td>
        <Td>{project.memberCount}</Td>
        <Td>{languages}</Td>
        <Td>{project.openPositions}</Td>
        <Td>{projectTypeTag({ type: project.type })}</Td>
        <Td>{projectStatusTag({ status: project.status })}</Td>
        <Td>
          <Flex gap={1} alignItems="center">
            <Img src={InspectIcon} alt="Inspect icon" h="20px" />
            <Img src={noteIcon} alt="Note icon" h="20px" />
          </Flex>
        </Td>
      </Tr>
    )
  })
}
