import { ProjectMemberOnProject } from "@/types/project/response"
import { Box, Table, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react"

interface Props {
  members: ProjectMemberOnProject[]
  status: "current" | "former"
}

export const ProjectMemberTable = ({ members, status }: Props) => {
  const headers = ["Name", "Role"]

  return (
    <Box>
      <Table
        variant="striped"
        size="lg"
        w="200"
        sx={{
          "th, td": {
            border: "1px solid #EBEDF0",
            p: "8px",
            fontSize: "14px",
            minW: "40",
          },
        }}
      >
        <Thead backgroundColor={"#F8F9FA"}>
          <Tr>
            {headers.map((header, index) => (
              <Th
                key={index}
                fontWeight="400"
                fontSize="14px"
                lineHeight="21px"
                textTransform="none"
                color="#847B8B"
              >
                {header}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {status === "current"
            ? members.map((member, index) => (
                <Tr key={index}>
                  {member.leftAt === null && (
                    <>
                      <Td>{member.firstName + " " + member.lastName}</Td>
                      <Td>
                        {member.roles.map((role, idx) =>
                          idx !== member.roles.length - 1
                            ? role.name + ","
                            : role.name
                        )}
                      </Td>
                    </>
                  )}
                </Tr>
              ))
            : members.map((member, index) => (
                <Tr key={index}>
                  {member.leftAt !== null && (
                    <>
                      <Td>{member.firstName + " " + member.lastName}</Td>
                      <Td>
                        {member.roles.map((role, idx) =>
                          idx !== member.roles.length - 1
                            ? role.name + ","
                            : role.name
                        )}
                      </Td>
                    </>
                  )}
                </Tr>
              ))}
        </Tbody>
      </Table>
    </Box>
  )
}
