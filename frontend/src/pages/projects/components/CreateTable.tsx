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

interface CreateTableProps {
  data: any
  topic: string
}

export const CreateTable = ({ data, topic }: CreateTableProps) => {
  // tried to do a theme for tables but it didn't work...
  const border = "1px solid #E9ECEF"

  // Make Assess button unclickable if the user is not a member
  // TODO: when user info is available
  const isMember = true

  if (topic === "PROJECT MEMBERS") {
    if (data.length === undefined || data.length === 0) {
      return (
        <Flex direction={"column"}>
          <Text color={"firma.shade"} py={"10px"}>
            {topic}
          </Text>
          <Text fontWeight={500}>No members</Text>
        </Flex>
      )
    } else {
      return (
        <Flex direction={"column"} w={"full"} pt={"20px"}>
          <Text color={"firma.shade"} py={"10px"}>
            {topic}
          </Text>

          <TableContainer>
            <Table size={"sm"}>
              <Thead>
                <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
                  <Th w={"200px"}>Name</Th>
                  <Th border={border}>Role</Th>
                  <Th w={"152px"}>Status</Th>
                  <Th border={border} w={"152px"}>
                    Peer Assesment
                  </Th>
                </Tr>
              </Thead>
              <Tbody>
                {data.map((member: any) => (
                  <Tr
                    key={member.firstName + member.lastName}
                    bg={"white"}
                    border={border}
                  >
                    <Td _hover={{ color: "firma.main" }} h={"65px"}>
                      <Link
                        to="/profile/$profileId"
                        params={{ profileId: member.id }}
                      >
                        {member.firstName} {member.lastName}
                      </Link>
                    </Td>
                    <Td border={border}>{member.role}</Td>
                    <Td
                      color={
                        member.status === "Active" ? "firma.green" : "firma.red"
                      }
                      border={border}
                    >
                      {member.status}
                    </Td>

                    {/* Non members get unclickable Assess button, members get btn:
                  Assess or text: Assesed */}
                    {isMember ? (
                      member.assesed === "yes" ? (
                        <Td color={"firma.green"}>Assesed</Td>
                      ) : (
                        <Td>
                          <Link to={member.assesed}>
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
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </Flex>
      )
    }
  } else if (topic === "OPEN POSITIONS") {
    if (data.length === 0) {
      return (
        <Flex direction={"column"}>
          <Text color={"firma.shade"} py={"10px"}>
            {topic}
          </Text>
          <Text fontWeight={500}>No open positions</Text>
        </Flex>
      )
    } else {
      return (
        <Flex direction={"column"} w={"full"} pt={"20px"}>
          <Text color={"firma.shade"} py={"10px"}>
            {topic}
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
                {data.map((openPositions: any) => (
                  <Tr key={openPositions.position} bg={"white"}>
                    <Td>{openPositions.position}</Td>

                    <Td border={border}>
                      <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
                        {openPositions.skills.map((skill: string) => (
                          <Tag key={skill} text={skill} />
                        ))}
                      </Flex>
                    </Td>

                    <Td border={border} textAlign={"center"} fontWeight={600}>
                      {openPositions.amount}
                    </Td>

                    <Td border={border}>
                      <Button>Apply</Button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </Flex>
      )
    }
  } else {
    return null
  }
}
