import { projectAPI } from "@/services/API/project"
import { Project } from "@/types/project/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import noteIcon from "../../../../assets/notes.png"
import { projectStatusTag } from "./project-status-tag"
import { projectTypeTag } from "./project-type-tag"

const projectQuery = {
  queryKey: ["projects"],
  queryFn: () => projectAPI.getAll(),
}
// TODO: Overdue logic
export const ProjectContents = () => {
  const { data: projects = [] } = useQuery<Project[]>(projectQuery)

  return projects.map((project, index) => {
    // TODO: Change; For future its going to be scrum master
    const projectManager = project.projectMembers.find((m) =>
      m.roles.includes("Project Manager")
    )
    const projectManagerName = projectManager
      ? `${projectManager.firstName} ${projectManager.lastName}`
      : "No Project Manager Assigned"
    // TODO: refactor this to NOT USE length if backend is fine with that
    const projectMemberCount = project.projectMembers.length

    const languages = project.languages.map((l) => l.name).join(", ")
    // This aint the thing, backend is working on this
    const openPositions = project.openPositionsOnProject.reduce(
      (acc, pos) => acc + pos.count,
      0
    )

    return (
      <Tr key={project.id}>
        <Td>{index + 1}</Td>
        <Td>{project.name}</Td>
        <Td>{projectManagerName}</Td>
        <Td>{projectMemberCount}</Td>
        <Td>{languages}</Td>
        <Td>Open Position ({openPositions})</Td>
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
