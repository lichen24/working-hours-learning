import {
  Box,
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
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Tag } from "../../../components/tag"
import { projectServices } from "../../../services/API/project.ts"

interface Props {
  profileId: String
}

interface ProjectHistory {
  id: string
  projectName: string
  status: String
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
          status: project.status,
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
            <Tr bg={"#E8E8E8"} color={"#8385A4"} border={border} h={"40px"}>
              <Th color={"firma.shade"} fontWeight={"medium"} fontSize={"11px"}>
                Project Name
              </Th>
              <Th
                border={border}
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"11px"}
              >
                Status
              </Th>
              <Th color={"firma.shade"} fontWeight={"medium"} fontSize={"11px"}>
                Role
              </Th>
              <Th
                border={border}
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"11px"}
              >
                Date
              </Th>
            </Tr>
          </Thead>

          <Tbody>
            {projectHistory.map(
              ({ id, projectName, status, role, startDate, endDate }) => {
                return (
                  <Tr key={projectName} border={"2px solid #E9ECEF"}>
                    <Td _hover={{ color: "firma.main" }}>
                      <Link
                        to={"/projects/$projectId"}
                        params={{ projectId: id }}
                      >
                        {projectName}
                      </Link>
                    </Td>
                    <Td border={border}>{status}</Td>
                    <Td border={border}>
                      {role.map((r, index) => (
                        <span key={r}>
                          {r}
                          {index < role.length - 1 && ", "}
                        </span>
                      ))}
                    </Td>
                    <Td border={border}>
                      <Flex direction={"row"}>
                        From:{" "}
                        <Flex
                          bg={"#E8E8E8"}
                          border={border}
                          borderRadius={"10px"}
                          w={"85px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                        >
                          {new Date(startDate)
                            .toLocaleDateString()
                            .replace(/\//g, "-")}{" "}
                        </Flex>
                        To:{" "}
                        <Flex
                          bg={"#E8E8E8"}
                          border={border}
                          borderRadius={"10px"}
                          w={"85px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                        >
                          {endDate
                            ? new Date(endDate)
                                .toLocaleDateString()
                                .replace(/\//g, "-")
                            : "Ongoing"}
                        </Flex>
                      </Flex>
                    </Td>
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
