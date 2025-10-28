import { projectAPI } from "@/services/API/project"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import type { AdminProjectsPaginated } from "@/types/project/response"
import { Box, Flex, Td, Text, Tr } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { projectStatusTag } from "../project-status-tag"
import { projectTypeTag } from "../project-type-tag"

const projectQuery = (
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["projects", page, take, filters],
  queryFn: () => projectAPI.getAllAdmin({ page, take, ...filters }),
  placeholderData: keepPreviousData,
})

interface Props {
  page: number
  take: number
  filter: PaginationFilter
  setCount: (count: number) => void
}

export const ApplicationContents = ({
  page,
  take,
  filter,
  setCount,
}: Props) => {
  const { data: adminProjectResponse } = useQuery<AdminProjectsPaginated>(
    projectQuery(page, take, filter)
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
        <Td>
          {project.projectManagers.map((manager) => manager.name).join(", ")}
        </Td>
        <Td>{project.technologies.map((t) => t).join(", ")}</Td>
        <Td>{languages}</Td>
        <Td>
          <Box h="full" w="full">
            <Flex gap="2%" alignItems="center">
              <Link to={project.id}>
                <Text textDecor="underline" cursor="pointer">
                  Open Applications
                </Text>
              </Link>
              ({project.openApplications})
            </Flex>
          </Box>
        </Td>
        <Td>{projectTypeTag({ type: project.type })}</Td>
        <Td>{projectStatusTag({ status: project.status })}</Td>
      </Tr>
    )
  })
}
