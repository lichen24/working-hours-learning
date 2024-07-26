import {
  Button,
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
import { OpenPosition, ProjectMember } from "../../../types/project"
import { firstLetterToCapital } from "../../../utils/first-letter-to-capital"

interface Props {
  data: any
  topicTitle: string
  handleApplyPosition?: () => void
  isMember?: boolean
}

export const CreateTable = ({
  data,
  topicTitle,
  handleApplyPosition,
  isMember = false,
}: Props) => {
  /*
    Project members table

    or 

    Open positions table
  */

  const border = "1px solid #E9ECEF" // TODO - create theme for tables

  if (topicTitle.toLowerCase() === "project members") {
    if (!data.length) {
      return <Text fontWeight={500}>No project members</Text>
    }

    return (
      <Flex direction={"column"} w={"full"} pt={"20px"}>
        <TableContainer>
          <Table size={"sm"}>
            <Thead>
              <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
                <Th w={"200px"}>Name</Th>
                <Th border={border}>Role</Th>
                <Th w={"152px"}>Status</Th>

                {isMember && (
                  <Th border={border} w={"152px"}>
                    Peer Assessment
                  </Th>
                )}
              </Tr>
            </Thead>

            <Tbody>
              {(data as ProjectMember[]).map(
                ({ userId, firstName, lastName, roles, status }) => {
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

                      <Td border={border}>
                        <Flex wrap={"wrap"}>
                          {roles.map((role) => {
                            return <Tag key={role} text={role} />
                          })}
                        </Flex>
                      </Td>

                      <Td
                        color={
                          status.toLowerCase() === "active"
                            ? "firma.green"
                            : "firma.red"
                        }
                        border={border}
                      >
                        {firstLetterToCapital(status)}
                      </Td>

                      {isMember && (
                        <Td>
                          <Button>Assess</Button>
                        </Td>
                      )}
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

                <Th border={border} w={"152px"}>
                  Apply
                </Th>
              </Tr>
            </Thead>

            <Tbody>
              {(data as OpenPosition[]).map(({ count, role, skills }) => {
                return (
                  <Tr key={role} bg={"white"}>
                    <Td>{role}</Td>
                    <Td border={border}>
                      <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
                        {skills.map((skill: string) => {
                          return <Tag key={skill} text={skill} />
                        })}
                      </Flex>
                    </Td>

                    <Td border={border} textAlign={"center"} fontWeight={600}>
                      {count}
                    </Td>

                    <Td border={border}>
                      <Button onClick={handleApplyPosition}>Apply</Button>
                    </Td>
                  </Tr>
                )
              })}
            </Tbody>
          </Table>
        </TableContainer>
      </Flex>
    )
  }
}
