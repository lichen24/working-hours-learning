import { projectAPI } from "@/services/API/project"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { AdminProjectsPaginated } from "@/types/project/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import noteIcon from "../../../../assets/notes.png"
import { projectStatusTag } from "./project-status-tag"
import { projectTypeTag } from "./project-type-tag"

const projectQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["projects", offset, take, filters],
  queryFn: () => projectAPI.getAllAdmin(offset, take, filters),
  placeholderData: keepPreviousData,
})

interface Props {
  offset: number
  take: number
  filter: PaginationFilter
  setCount: (count: number) => void
}

export const ProjectContents = ({ offset, take, filter, setCount }: Props) => {
  const { data: adminProjectResponse } = useQuery<AdminProjectsPaginated>(
    projectQuery(offset, take, filter)
  )

  const adminProjects = adminProjectResponse?.data ?? []

  setCount(adminProjectResponse?.count ?? 0)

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
