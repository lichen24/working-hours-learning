import {
  Flex,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Button,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { Tag } from "../../../components/tag"
import { OpenPosition, ProjectMember } from "../../../types/project"
import { firstLetterToCapital } from "../../../utils/first-letter-to-capital"
import { useState } from "react"

interface CreateTableProps {
  data: any
  topicTitle: string
  text: string
}

const NoData = ({ topicTitle, text }: { topicTitle: string; text: string }) => {
  return (
    <Flex direction={"column"}>
      <Text color={"firma.shade"} py={"10px"}>
        {topicTitle}
      </Text>
      <Text fontWeight={500}>{text}</Text>
    </Flex>
  )
}

export const CreateTable = ({ data, topicTitle }: CreateTableProps) => {
  // tried to do a theme for tables but it didn't work...
  const border = "1px solid #E9ECEF"

  // Make Assess button unclickable if the user is not a member
  // TODO: when user info is available
  const isMember = true

  interface Props {
    data: ProjectMember[] | OpenPosition[]
    topicTitle: string
  }

  if (topicTitle.toLowerCase() === "project members") {
    if (!data.length) {
      return <NoData topicTitle={topicTitle} text="No members" />
    }
    const CreateTable = ({ data, topicTitle }: Props) => {
      // tried to do a theme for tables but it didn't work...
      const border = "1px solid #E9ECEF"

      // Make Assess button unclickable if the user is not a member
      // TODO: when user info is available
      const isMember = true
      const [showCurrent, setShowCurrent] = useState<boolean>(true)

      if (topicTitle.toLowerCase() === "project members") {
        if (!data.length) {
          return <NoData topicTitle={topicTitle} text="No members" />
        }

        return (
          <Flex direction={"column"} w={"full"} pt={"20px"}>
            <Text color={"firma.shade"} py={"10px"}>
              {topicTitle}
            </Text>

            <Button
              onClick={() => setShowCurrent(true)}
              bg={showCurrent ? "firma.blue" : "gray.100"}
              color={showCurrent ? "white" : "black"}
              border={"1px solid firma.main"}
              mr={2}
            >
              Current
            </Button>
            <Button
              onClick={() => setShowCurrent(false)}
              bg={!showCurrent ? "firma.blue" : "gray.100"}
              color={!showCurrent ? "white" : "black"}
              border={"1px solid firma.main"}
            >
              Former
            </Button>

            <TableContainer>
              <Table size={"sm"}>
                <Thead>
                  <Tr
                    bg={"#F8F9FA"}
                    color={"#8385A4"}
                    border={border}
                    h={"40px"}
                  >
                    <Th w={"200px"}>Name</Th>
                    <Th border={border}>Role</Th>
                    <Th w={"152px"}>Status</Th>
                    <Th border={border} w={"152px"}>
                      Peer Assessment
                    </Th>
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

                          {isMember ? (
                            <Td>
                              <Button>Assess</Button>
                            </Td>
                          ) : (
                            <Td>
                              <Button
                                bg={"#F8F9FA"}
                                color={"firma.shade"}
                                border={"1px solid white"}
                                _hover={{
                                  bg: "#F8F9FA",
                                  color: "firma.shade",
                                  cursor: "default",
                                }}
                              >
                                Assess
                              </Button>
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
          return <NoData topicTitle={topicTitle} text="No open positions" />
        }

        return (
          <Flex direction={"column"} w={"full"} pt={"20px"}>
            <Text color={"firma.shade"} py={"10px"}>
              {topicTitle}
            </Text>

            <TableContainer>
              <Table whiteSpace={"wrap"} size={"sm"}>
                <Thead>
                  <Tr
                    bg={"#F8F9FA"}
                    color={"#8385A4"}
                    border={border}
                    h={"40px"}
                  >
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
                          <Flex
                            wrap={"wrap"}
                            left={"-10px"}
                            position={"relative"}
                          >
                            {skills.map((skill: string) => {
                              return <Tag key={skill} text={skill} />
                            })}
                          </Flex>
                        </Td>

                        <Td
                          border={border}
                          textAlign={"center"}
                          fontWeight={600}
                        >
                          {count}
                        </Td>

                        <Td border={border}>
                          <Button>Apply</Button>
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
  }
}
