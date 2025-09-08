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
import { Link, useRouter } from "@tanstack/react-router"
import { useCallback, useState } from "react"
import { ConfirmationModal } from "../../components/confirmation-modal"

interface Props {
  members: ProjectMemberOnProject[]
  status: "current" | "former"
  projectId?: string
}

export const ProjectMemberTable = ({ members, status, projectId }: Props) => {
  const [selectedMember, setSelectedMember] =
    useState<ProjectMemberOnProject | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const headers =
    status === "current" ? ["Name", "Role", "Remove"] : ["Name", "Role"]

  const refreshProject = useCallback(() => {
    router.invalidate()
  }, [router])

  // Filter members according to status
  const filteredMembers = members.filter((m) => {
    if (status === "current") {
      return m.roles.some((r) => !r.leftAt) // any active role
    } else {
      return m.roles.every((r) => r.leftAt) // all roles ended
    }
  })

  const handleRemoveClick = (member: ProjectMemberOnProject) => {
    setSelectedMember(member)
    setIsModalOpen(true)
  }

  const handleConfirmRemove = async () => {
    if (!selectedMember || !projectId) return
    setIsLoading(true)
    try {
      await projectAPI.removeStudentFromPhase(projectId, {
        userId: selectedMember.userId,
      })
      setSelectedMember(null)
      setIsModalOpen(false)
      refreshProject()
    } catch (error) {
      console.error("Something went wrong", error)
    } finally {
      setIsLoading(false)
    }
  }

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
          {filteredMembers.map((member, index) => (
            <Tr key={index}>
              <Td>
                <Link
                  to={"/admin/students/$studentId"}
                  params={{
                    studentId: member.userId,
                  }}
                >
                  {member.firstName + " " + member.lastName}
                </Link>
              </Td>
              <Td>
                {member.roles.map((role, idx) =>
                  idx !== member.roles.length - 1 ? role.name + ", " : role.name
                )}
              </Td>
              {status === "current" && (
                <Td>
                  <Flex pl="1rem">
                    <Img
                      mt="9%"
                      src={TrashIcon}
                      alt="Delete position"
                      w="20px"
                      h="20px"
                      cursor="pointer"
                      onClick={() => handleRemoveClick(member)}
                    />
                  </Flex>
                </Td>
              )}
            </Tr>
          ))}
        </Tbody>
      </Table>

      {isModalOpen && selectedMember && (
        <ConfirmationModal
          closeModal={(value) => setIsModalOpen(value)}
          onSave={handleConfirmRemove}
          title="Remove Project Member"
          action="remove"
          subject={`${selectedMember.firstName} ${selectedMember.lastName} from this project`}
          isLoading={isLoading}
        />
      )}
    </Box>
  )
}
