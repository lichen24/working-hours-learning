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

import { Tag } from "../../../components/Tag"
import {
  OpenPositionProps,
  ProjectMembersProps,
} from "../../../types/ProjectProps"
import { firstLetterToCapital } from "../../../utils/firstLetterToCapital"

interface CreateTableProps {
  data: any
  topicTitle: string
}

const NoData = ({ topicTitle, text }: { topicTitle: string; text: string }) => (
  <Flex direction={"column"}>
    <Text color={"firma.shade"} py={"10px"}>
      {topicTitle}
    </Text>
    <Text fontWeight={500}>{text}</Text>
  </Flex>
)

export const CreateTable = ({ data, topicTitle }: CreateTableProps) => {
  // tried to do a theme for tables but it didn't work...
  const border = "1px solid #E9ECEF"

  // Make Assess button unclickable if the user is not a member
  // TODO: when user info is available
  const isMember = true

  console.log("member or whatever", data)

  if (topicTitle.toLowerCase() === "project members") {
    if (!data.length) {
      return <NoData topicTitle={topicTitle} text="No members" />
    }

    return (
      <Flex direction={"column"} w={"full"} pt={"20px"}>
        <Text color={"firma.shade"} py={"10px"}>
          {topicTitle}
        </Text>
        <TableContainer>
          <Table size={"sm"}>
            <Thead>
              <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
                <Th w={"200px"}>Name</Th>
                <Th border={border}>Role</Th>
                <Th w={"152px"}>Status</Th>
                <Th border={border} w={"152px"}>
                  Peer Assessment
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.map(
                ({
                  userId,
                  firstName,
                  lastName,
                  role,
                  status,
                  assessed,
                }: ProjectMembersProps) => (
                  <Tr key={userId} bg={"white"} border={border}>
                    <Td _hover={{ color: "firma.main" }} h={"65px"}>
                      <Link
                        to={"/profile/$profileId"}
                        params={{ profileId: userId }}
                      >
                        {firstName} {lastName}
                      </Link>
                    </Td>
                    <Td border={border}>{role}</Td>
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
                      assessed ? (
                        <Td color={"firma.green"}>Assessed</Td>
                      ) : (
                        <Td>
                          {/* FIXME: add params once peer-assessment route is made */}
                          <Link
                          // to={"/peer-assessment/$Member.userId"}
                          // params={{}}
                          >
                            <Button>Assess</Button>
                          </Link>
                        </Td>
                      )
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
              {data.map(({ count, role, skills }: OpenPositionProps) => {
                return (
                  <Tr key={role} bg={"white"}>
                    <Td>{role}</Td>
                    <Td border={border}>
                      <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
                        {skills.map((skill: string) => (
                          <Tag key={skill} text={skill} />
                        ))}
                      </Flex>
                    </Td>
                    <Td border={border} textAlign={"center"} fontWeight={600}>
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
