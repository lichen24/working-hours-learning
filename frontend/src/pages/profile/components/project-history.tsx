import { useAuth } from "@/hooks/use-auth"
import { Route } from "@/routes/_auth/profile.$profileId"
import { projectAPI } from "@/services/API/project"
import { displayErrorToast } from "@/utils/toast-manager"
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
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"

interface Props {
  profileId: string
}

interface ProjectHistory {
  id: string
  projectName: string
  status: string
  role: string[]
  startDate: Date
  endDate: Date | null
}

export const ProjectHistory = ({ profileId }: Props) => {
  const { projectResponse } = Route.useLoaderData()
  const projects = projectResponse.data
  const [projectHistory, setProjectHistory] = useState<ProjectHistory[]>([])

  const border = "1px solid #E9ECEF"

  useEffect(() => {
    const history = projects.flatMap(({ id, name, status, projectMembers }) =>
      projectMembers
        .filter(({ userId }) => userId === profileId)
        .map(({ roles, joinedAt, leftAt }) => ({
          id,
          projectName: name,
          status,
          role: roles,
          startDate: joinedAt,
          endDate: leftAt,
        }))
    )
    setProjectHistory(history)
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
            <Tr bg={"#ECECEC"} color={"#8385A4"} border={border} h={"40px"}>
              <Th
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"12px"}
                minW={"150px"}
                textTransform={"capitalize"}
              >
                Project Name
              </Th>
              <Th
                border={border}
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"12px"}
                minW={"200px"}
                textTransform={"capitalize"}
              >
                Status
              </Th>
              <Th
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"12px"}
                minW={"350px"}
                textTransform={"capitalize"}
              >
                Role
              </Th>
              <Th
                border={border}
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"12px"}
                textTransform={"capitalize"}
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
                    <Td
                      _hover={{ color: "firma.main" }}
                      fontWeight={"medium"}
                      fontSize={"14px"}
                    >
                      <Link
                        to={"/projects/$projectId"}
                        params={{ projectId: id }}
                      >
                        {projectName}
                      </Link>
                    </Td>
                    <Td border={border} fontWeight={"medium"} fontSize={"14px"}>
                      {status === "ONGOING" ? (
                        <Flex
                          bg={"#CCFFD4"}
                          borderRadius={"full"}
                          w={"90px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          color={"#2F953F"}
                        >
                          Ongoing
                        </Flex>
                      ) : status === "UPCOMING" ? (
                        <Flex
                          bg={"#FFEECC"}
                          borderRadius={"full"}
                          w={"100px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          color={"#DE9E21"}
                        >
                          Upcoming
                        </Flex>
                      ) : (
                        <Flex
                          bg={"firma.main"}
                          borderRadius={"full"}
                          w={"100px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          color={"white"}
                        >
                          Completed
                        </Flex>
                      )}
                    </Td>
                    <Td border={border} fontWeight={"medium"} fontSize={"14px"}>
                      {role.map((r, index) => (
                        <span key={r}>
                          {r}
                          {index < role.length - 1 && ", "}
                        </span>
                      ))}
                    </Td>
                    <Td border={border} fontWeight={"medium"} fontSize={"14px"}>
                      <Flex direction={"row"} alignItems={"center"}>
                        <Flex color={"firma.shade"}>From: </Flex>
                        <Flex
                          bg={"#ECECEC"}
                          border={border}
                          borderRadius={"full"}
                          w={"100px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                        >
                          {new Date(startDate)
                            .toLocaleDateString()
                            .replace(/\//g, "-")}{" "}
                        </Flex>
                        <Flex color={"firma.shade"}>To: </Flex>
                        <Flex
                          bg={"#ECECEC"}
                          border={border}
                          borderRadius={"full"}
                          w={"100px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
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
