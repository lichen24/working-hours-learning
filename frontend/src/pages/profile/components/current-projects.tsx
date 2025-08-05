import { Route } from "@/routes/_auth/profile.$profileId"
import { ProjectType } from "@/types/project/enums.ts"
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
import { ProjectType } from "@/types/project/enums.ts"

interface Props {
  profileId: string
}

interface CurrentProjects {
  id: string
  projectName: string
  type: ProjectType
  role: [{ id: string; name: string }]
  startDate: Date
}

export const CurrentProjects = ({ profileId }: Props) => {
  const { projectResponse } = Route.useLoaderData()
  const projects = projectResponse.data
  const [currentProjects, setCurrentProjects] = useState<CurrentProjects[]>([])

  useEffect(() => {
    const current = projects.flatMap((project) =>
      project.projectMembers
        .filter(
          (projectMembers) =>
            projectMembers.userId === profileId &&
            projectMembers.leftAt === null
        )
        .map((projectMembers) => ({
          id: project.id,
          projectName: project.name,
          role: projectMembers.roles,
          type: project.type,
          startDate: projectMembers.joinedAt,
        }))
    )

    setCurrentProjects(current)
  }, [])

  const border = "1px solid #E9ECEF"

  if (!currentProjects.length) {
    return (
      <Text mt={"10px"} color={"#8385A4"}>
        No current projects.
      </Text>
    )
  }

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>OWN PROJECTS</Text>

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
                w={"200px"}
                textTransform={"capitalize"}
              >
                Project Type
              </Th>
              <Th
                border={border}
                color={"firma.shade"}
                fontWeight={"medium"}
                fontSize={"12px"}
                w={"150px"}
                textTransform={"capitalize"}
              >
                Starting Date
              </Th>
            </Tr>
          </Thead>

          <Tbody>
            {currentProjects.map(
              ({ id, projectName, role, type, startDate }) => {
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
                      {role.map((r, index) => (
                        <span key={r.id}>
                          {r.name}
                          {index < role.length - 1 && ", "}
                        </span>
                      ))}
                    </Td>
                    <Td border={border} fontWeight={"medium"} fontSize={"14px"}>
                      {type === ProjectType.INTERNAL ? (
                        <Flex
                          bg={"#FBECD1"}
                          borderRadius={"full"}
                          border={"1px"}
                          borderColor={"#DE9E21"}
                          w={"90px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          color={"#2F953F"}
                        >
                          Internal
                        </Flex>
                      ) : (
                        <Flex
                          bg={"#E6F7FA"}
                          borderRadius={"full"}
                          border={"1px"}
                          borderColor={"#B3E7EF"}
                          w={"100px"}
                          h={"30px"}
                          ml={"5px"}
                          mr={"5px"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          color={"black"}
                        >
                          External
                        </Flex>
                      )}
                    </Td>
                    <Td border={border} fontWeight={"medium"} fontSize={"14px"}>
                      {new Date(startDate)
                        .toLocaleDateString()
                        .replace(/\//g, "-")}{" "}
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
