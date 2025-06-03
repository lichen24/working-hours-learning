import { roleAPI } from "@/services/API/role"
import { skillAPI } from "@/services/API/skill"
import { userAPI } from "@/services/API/user"
import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { StudentStatus } from "@/types/user/enums"
import { Student } from "@/types/user/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import DeleteIcon from "../../../../assets/admin-delete-icon.png"
import EditIcon from "../../../../assets/admin-edit-icon.png"
import { DeleteSkillModal } from "./delete-skill-modal"
import { EditSkillModal } from "./edit-skill-modal"

interface Props {
  dataType: string
}

export const AdminTableContent = ({ dataType }: Props) => {
  const [data, setData] = useState<(Student | Role | Skill)[]>([])

  // Edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  // Selected skill for deletion
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        let result: Student[] | Role[] | Skill[] = []

        if (dataType === "User Management") {
          result = await userAPI.getActiveStudents(StudentStatus.ACTIVE)
        } else if (dataType === "Roles") {
          result = await roleAPI.getAll()
        } else if (dataType === "Skills") {
          result = await skillAPI.getAll()
        }

        setData(result)
      } catch (error) {
        console.error(`Failed to fetch ${dataType}:`, error)
      }
    }

    fetchData()
  }, [dataType])

  return (
    <>
      {data.map((item, index) => (
        <Tr key={index}>
          <Td>{index + 1}</Td> {/* Numeric order */}
          {/* Render User Full Name */}
          {"user" in item ? (
            <Td>
              {(item as Student).user?.firstName}{" "}
              {(item as Student).user?.lastName}
            </Td>
          ) : (
            <Td>{item.name}</Td>
          )}
          {dataType === "User Management" && <Td></Td>}
          {dataType === "Roles" && <Td></Td>}
          {/* Skills only: display type */}
          {dataType === "Skills" && "type" in item ? (
            <Td>{(item as Skill).type}</Td>
          ) : null}
          {/* Action buttons */}
          <Td>
            <Flex gap="10px">
              <Img
                src={EditIcon}
                alt="Edit icon"
                h="20px"
                cursor="pointer"
                // Skills Edit Modal
                onClick={
                  dataType === "Skills"
                    ? () => setIsEditModalOpen(true)
                    : undefined
                }
              />

              {/* Delete icon always visible */}
              <Img
                src={DeleteIcon}
                alt="Delete icon"
                h="20px"
                cursor="pointer"
                // Skills Delete Modal
                onClick={
                  dataType === "Skills"
                    ? () => {
                        setSelectedSkill(item as Skill)
                        setIsDeleteModalOpen(true)
                      }
                    : undefined
                }
              />
            </Flex>
          </Td>
        </Tr>
      ))}

      {/* Edit Skill Modal (only if dataType === "Skills") */}
      {dataType === "Skills" && isEditModalOpen && (
        <EditSkillModal closeModal={setIsEditModalOpen} />
      )}

      {/* Delete Skill Modal (only if dataType === "Skills") */}
      {dataType === "Skills" && isDeleteModalOpen && selectedSkill && (
        <DeleteSkillModal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false)
            setSelectedSkill(null)
          }}
          skillId={selectedSkill.id}
          onDeleteSuccess={(deletedId: string) => {
            setData((prevData) =>
              prevData.filter((skill) => (skill as Skill).id !== deletedId)
            )
          }}
        />
      )}
    </>
  )
}
