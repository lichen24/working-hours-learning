import {
  Flex,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { Link, useLoaderData } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Tag } from "../../../components/tag"
import { projectServices } from "../../../services/API/project.ts"

interface Props {
  profileId: String
}

interface ProjectHistory {
  id: string
  projectName: string
  role: string[]
  startDate: Date
  endDate: Date
}

export const ProjectHistory = ({ profileId }: Props) => {
  const border = "1px solid #E9ECEF"
  const [projectHistory, setProjectHistory] = useState<ProjectHistory[]>([])

  const getData = async () => {
    const projects = await projectServices.getProjects()

    const history = projects.flatMap((project) =>
      project.projectMembers
        .filter((projectMembers) => projectMembers.userId === profileId)
        .map((projectMembers) => ({
          id: project.id,
          projectName: project.name,
          role: projectMembers.roles,
          startDate: projectMembers.joinedAt,
          endDate: projectMembers.leftAt,
        }))
    )
    setProjectHistory(history)
  }

  useEffect(() => {
    getData()
  }, [])

  if (!projectHistory.length) {
    return (
      <Text mt={"10px"} color={"#8385A4"}>
        No project history.
      </Text>
    )
  }

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>PROJECT HISTORY</Text>

      <TableContainer mt={"10px"}>
        <Table size={"sm"}>
          <Thead>
            <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
              <Th>Project Name</Th>
              <Th border={border}>Role</Th>
              <Th>Start Date</Th>
              <Th border={border}>End Date</Th>
            </Tr>
          </Thead>

          <Tbody>
            {projectHistory.map(
              ({ id, projectName, role, startDate, endDate }) => {
                return (
                  <Tr key={projectName} bg={"white"} border={border}>
                    <Td _hover={{ color: "firma.main" }}>
                      <Link
                        to={"/projects/$projectId"}
                        params={{ projectId: id }}
                      >
                        {projectName}
                      </Link>
                    </Td>

                    <Td border={border}>{role}</Td>
                  </Tr>
                )
              }
            )}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
