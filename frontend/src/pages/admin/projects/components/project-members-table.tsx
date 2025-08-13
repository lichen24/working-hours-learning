import TrashIcon from "@/assets/admin-delete-icon.svg"
import { projectAPI } from "@/services/API/project"
import { ProjectMemberOnProject } from "@/types/project/response"
import {
  Box,
  Flex,
  Img,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { useEffect, useState } from "react"

interface Props {
  members: ProjectMemberOnProject[]
  status: "current" | "former"
  projectId?: string
}

export const ProjectMemberTable = ({ members, status, projectId }: Props) => {
  const [member, setMember] = useState<string>()
  const router = useRouter()

  const headers =
    status === "current" ? ["Name", "Role", "Remove"] : ["Name", "Role"]

  const refreshProject = () => {
    router.invalidate()
  }

  useEffect(() => {
    const handleRemoveUser = async () => {
      if (member) {
        try {
          await projectAPI.removeStudentFromPhase(projectId!, {
            userId: member!,
          })
          setMember(undefined)
          refreshProject()
        } catch (error) {
          console.error("Something went wrong", error)
        }
      }
    }
    handleRemoveUser()
  }, [member])

  return (
    <Box>
      <Table
        variant="striped"
        size="lg"
        w="200"
        sx={{
          "th:not(:last-child), td:not(:last-child)": {
            border: "1px solid #EBEDF0",
            p: "8px",
            fontSize: "14px",
            minW: "40",
          },
          "th:last-child, td:last-child": {
            p: "8px",
            fontSize: "14px",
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

                      <Td>
                        <Flex pl="1rem">
                          <Img
                            mt="9%"
                            src={TrashIcon}
                            alt="Delete position"
                            w="20px"
                            h="20px"
                            bg="white"
                            onClick={() => setMember(member.userId)}
                          />
                        </Flex>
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
