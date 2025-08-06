import {
  OpenPositionOnProject,
  ProjectMember,
  ProjectMemberOnProject,
} from "@/types/project/response"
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
import { Tag } from "../../../components/tag"

interface Props {
  data: OpenPositionOnProject[] | ProjectMemberOnProject[]
  topicTitle: string
  isMember?: boolean
}

export const CreateTable = ({ data, topicTitle }: Props) => {
  /*
    Project members table

    or 

    Open positions table
  */

  const border = "1px solid #E9ECEF" // TODO - create theme for tables

  if (topicTitle.toLowerCase() === "project members") {
    if (!data.length) {
      return (
        <Text fontWeight={500} mt={"10px"}>
          No members
        </Text>
      )
    }

    return (
      <Flex direction={"column"} w={"full"} pt={"20px"}>
        <TableContainer>
          <Table size={"sm"}>
            <Thead>
              <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
                <Th w={"200px"}>Name</Th>
                <Th border={border}>Role</Th>
                {/* TODO: Return when Assessments are implemented
                {isMember && (
                  <Th border={border} w={"152px"}>
                    Peer Assessment
                  </Th>
                )}
                  */}
              </Tr>
            </Thead>

            <Tbody>
              {(data as ProjectMember[]).map(
                ({ userId, firstName, lastName, roles }) => {
                  return (
                    <Tr key={userId} bg={"white"} border={border}>
                      <Td _hover={{ color: "firma.main" }} h={"65px"}>
                        <Link
                          to={"/profile/$profileId"}
                          params={{ profileId: userId }}
                        >
                          {firstName} {lastName}
                        </Link>
                      </Td>

                      <Td border={border} left={"-10px"} position={"relative"}>
                        <Flex wrap={"wrap"}>
                          {roles.map((role) => {
                            return <Tag key={role.id} text={role.name} />
                          })}
                        </Flex>
                      </Td>
                      {/* TODO: Return when Assessments are implemented
                      {isMember && (
                        <Td>
                          <Button>Assess</Button>
                        </Td>
                      )}
                        */}
                    </Tr>
                  )
                }
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Flex>
    )
  } else if (topicTitle.toLowerCase() === "open positions") {
    if (!data.length) {
      return null
    }

    return (
      <Flex direction={"column"} w={"full"} pt={"20px"}>
        <Text color={"firma.shade"} py={"10px"}>
          {topicTitle}
        </Text>

        <TableContainer>
          <Table whiteSpace={"wrap"} size={"sm"}>
            <Thead>
              <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
                <Th w={"200px"}>Role</Th>

                <Th border={border}>Skills</Th>

                <Th border={border} w={"152px"}>
                  Open Positions
                </Th>
              </Tr>
            </Thead>

            <Tbody>
              {(data as OpenPositionOnProject[]).map(
                ({ count, role, skills }) => {
                  return (
                    <Tr key={role} bg={"white"}>
                      <Td>{role}</Td>

                      <Td border={border}>
                        <Flex
                          wrap={"wrap"}
                          left={"-10px"}
                          position={"relative"}
                        >
                          {skills.map((skill) => {
                            return <Tag key={skill.id} text={skill.name} />
                          })}
                        </Flex>
                      </Td>

                      <Td border={border} textAlign={"center"} fontWeight={600}>
                        {count}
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
}
