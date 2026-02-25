import { projectAPI } from "@/services/API/project"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import type { AdminProjectsPaginated } from "@/types/project/response"
import { Flex, IconButton, Img, Td, Tr } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import noteIcon from "../../../../assets/notes.png"
import { ProjectModal } from "./project-modal"
import { projectStatusTag } from "./project-status-tag"
import { projectTypeTag } from "./project-type-tag"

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

export const ProjectContents = ({ page, take, filter, setCount }: Props) => {
  const { data: adminProjectResponse } = useQuery<AdminProjectsPaginated>(
    projectQuery(page, take, filter)
  )
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [projectId, setProjectId] = useState("")
  const adminProjects = adminProjectResponse?.data ?? []

  useEffect(() => {
    if (adminProjectResponse?.count !== undefined) {
      setCount(adminProjectResponse.count)
    }
  }, [adminProjectResponse?.count, setCount])

  return adminProjects.map((project, index) => {
    const languages = project.language
      .map((l) => l)
      .join(", ")
      .toUpperCase()

    return (
      <Tr key={project.id}>
        <Td>{index + 1}</Td>
        <Td>
          <Link to={`${project.id}`}>{project.name}</Link>
        </Td>
        <Td>
          {project.projectManagers.map((manager) => manager.name).join(", ")}
        </Td>

        <Td>{project.memberCount}</Td>
        <Td>{languages}</Td>
        <Td>{project.openPositions}</Td>
        <Td>{projectTypeTag({ type: project.type })}</Td>
        <Td>{projectStatusTag({ status: project.status })}</Td>
        <Td>
          <Flex gap={1} alignItems="center">
            <Link to={`${project.id}`}>
              <IconButton
                aria-label="View Project"
                size="sm"
                variant="outline"
                border="none"
                color="#2B2E48"
                _hover={{ bg: "transparent" }}
                _focus={{
                  bg: "transparent",
                  boxShadow: "none",
                  outline: "none",
                }}
                _active={{
                  bg: "transparent",
                  boxShadow: "none",
                  outline: "none",
                }}
                onClick={() => {}}
                icon={
                  <Img
                    src={InspectIcon}
                    alt="Inspect project icon"
                    h="20px"
                    w="20px"
                  />
                }
              />
            </Link>

            <IconButton
              aria-label="Edit Project"
              size="sm"
              variant="outline"
              border="none"
              color="#2B2E48"
              _hover={{ bg: "transparent" }}
              _focus={{
                bg: "transparent",
                boxShadow: "none",
                outline: "none",
              }}
              _active={{
                bg: "transparent",
                boxShadow: "none",
                outline: "none",
              }}
              onClick={() => {
                setProjectId(project.id)
                setEditModalOpen(true)
              }}
              icon={
                <Img src={noteIcon} alt="Edit project icon" h="20px" w="20px" />
              }
            />
            {editModalOpen && (
              <ProjectModal
                closeModal={setEditModalOpen}
                projectId={projectId}
                title={"Edit a project"}
              />
            )}
          </Flex>
        </Td>
      </Tr>
    )
  })
}
