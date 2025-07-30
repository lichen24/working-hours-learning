import { projectAPI } from "@/services/API/project"
import { AdminProjectsPaginated } from "@/types/project/response"
import { Td, Tr } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { projectStatusTag } from "../project-status-tag"
import { projectTypeTag } from "../project-type-tag"
import { PaginationFilter } from "@/types/pagination/response.ts"

const projectQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["projects", offset, take, filters],
  queryFn: () => projectAPI.getAdminPaginated(offset, take, filters),
  placeholderData: keepPreviousData,
})

interface Props {
  offset: number
  take: number
  filter: PaginationFilter
  setCount: (count: number) => void
}

export const ApplicationContents = ({
  offset,
  take,
  filter,
  setCount,
}: Props) => {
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
        <Td>{project.technologies}</Td>
        <Td>{languages}</Td>
        <Td>
          <span
            style={{
              textDecoration: "underline",
              cursor: "pointer",
            }}
            onClick={() => {}}
          >
            Open Applications ({project.openApplications})
          </span>
        </Td>
        <Td>{projectTypeTag({ type: project.type })}</Td>
        <Td>{projectStatusTag({ status: project.status })}</Td>
      </Tr>
    )
  })
}
