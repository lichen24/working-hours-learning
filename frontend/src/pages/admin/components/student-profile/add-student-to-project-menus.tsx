import { projectAPI } from "@/services/API/project.ts"
import { PaginatedProjects, Project } from "@/types/project/response.ts"
import {
  Box,
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { BsChevronDown } from "react-icons/bs"

interface ProjectMenuProps {
  setSelectedProject: (project: Project) => void
}

export const ProjectMenu = ({ setSelectedProject }: ProjectMenuProps) => {
  const [selectedPosition, setSelectedPosition] = useState<Project | null>(null)

  const projectQuery = {
    queryKey: ["projects"],
    queryFn: () => projectAPI.getAll(),
  }
  const { data: response } = useQuery<PaginatedProjects>(projectQuery)
  const projects = response?.data ?? []

  return (
    <Box>
      <Flex mb="2%">
        <Text fontWeight="bold" fontSize="xl">
          Select Project
        </Text>
        <Text color="firma.red" fontWeight="bold">
          *
        </Text>
      </Flex>

      <Flex borderRadius="full" alignItems="center" w="full" mb="1%">
        <Menu matchWidth>
          <MenuButton
            p="5%"
            w="full"
            border="1px solid #E9ECEF"
            color="firma.text"
            m="none"
            bg="gray.50"
            as={Button}
            _placeholder={{ color: "firma.shade" }}
            _hover={{ boxShadow: "none" }}
          >
            <Flex justifyContent="space-between" alignItems="center">
              <Text
                color={selectedPosition ? "firma.text" : "firma.shade"}
                fontSize="xl"
              >
                {selectedPosition ? selectedPosition.name : "Project name"}
              </Text>
              <BsChevronDown />
            </Flex>
          </MenuButton>

          <MenuList maxH="200px" overflowY="auto">
            {projects.map((project) => (
              <MenuItem
                key={project.id}
                onClick={() => {
                  setSelectedPosition(project)
                  setSelectedProject(project)
                }}
              >
                {project.name}
              </MenuItem>
            ))}
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  )
}

interface PositionMenuProps {
  selectedProject: Project | null
  setSelectedRole: (role: string | null) => void
  setSelectedRoleId: (roleId: string) => void
}

export const PositionMenu = ({
  selectedProject,
  setSelectedRole,
  setSelectedRoleId,
}: PositionMenuProps) => {
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null)

  useEffect(() => {
    if (selectedProject) {
      setSelectedPosition(null)
      setSelectedRole(null)
      setSelectedRoleId("")
    }
  }, [selectedProject, setSelectedRole, setSelectedRoleId])

  return (
    <Box>
      <Flex mb="5px">
        <Text fontWeight="bold" fontSize="xl">
          Select Position
        </Text>
        <Text color="firma.red" fontWeight="bold">
          *
        </Text>
      </Flex>

      <Flex borderRadius="full" w="full" alignItems="center" mb="2%">
        <Menu matchWidth>
          <MenuButton
            w="full"
            border="1px solid #E9ECEF"
            color="firma.text"
            m="none"
            p="5%"
            bg="gray.50"
            as={Button}
            _placeholder={{ color: "#8385A4" }}
            _hover={{ boxShadow: "none" }}
          >
            <Flex justifyContent="space-between" alignItems="center">
              <Text
                color={selectedPosition ? "firma.text" : "firma.shade"}
                fontSize="xl"
              >
                {selectedPosition ?? "Position name"}
              </Text>
              <BsChevronDown />
            </Flex>
          </MenuButton>

          <MenuList>
            {selectedProject &&
              (selectedProject.openPositionsOnProject.filter(
                (position) => position.count > 0
              ).length > 0 ? (
                selectedProject.openPositionsOnProject
                  .filter((position) => position.count > 0)
                  .map((position) => (
                    <MenuItem
                      key={position.roleId}
                      onClick={() => {
                        setSelectedPosition(position.role)
                        setSelectedRole(position.role)
                        setSelectedRoleId(position.roleId)
                      }}
                    >
                      {position.role}
                    </MenuItem>
                  ))
              ) : (
                <MenuItem isDisabled>No open positions</MenuItem>
              ))}
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  )
}
