import { Route } from "@/routes/admin/settings"
import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { Student } from "@/types/user/response"
import { Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import DeleteIcon from "../../../../assets/admin-delete-icon.png"
import EditIcon from "../../../../assets/admin-edit-icon.png"
import { Tabs } from "./admin-settings-table"
import { DeleteSkillModal } from "./delete-skill-modal"
import { EditSkillModal } from "./edit-skill-modal"

export const AdminTableContent = ({ activeTab }: { activeTab: Tabs }) => {
  const { students, roles, skills } = Route.useLoaderData()
  const [data, setData] = useState<(Student | Role | Skill)[]>([])
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)

  useEffect(() => {
    switch (activeTab) {
      case Tabs.USER_MANAGEMENT:
        setData(students)
        break

      case Tabs.ROLES:
        setData(roles)
        break

      case Tabs.SKILLS:
        setData(skills)
        break
    }
  }, [activeTab])

  return (
    <>
      {data.map((item, index) => (
        <Tr key={index}>
          <Td>{index + 1}</Td>

          {"user" in item ? (
            <Td>{`${item.user?.firstName} ${item.user?.lastName}`}</Td>
          ) : (
            <Td>{item.name}</Td>
          )}

          {activeTab === Tabs.USER_MANAGEMENT && <Td></Td>}
          {activeTab === Tabs.ROLES && <Td></Td>}
          {activeTab === Tabs.SKILLS && <Td>{(item as Skill).type}</Td>}

          <Td>
            <Flex gap="10px">
              <Img
                src={EditIcon}
                alt="Edit icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  if (activeTab === Tabs.SKILLS) setIsEditModalOpen(true)
                }}
              />

              <Img
                src={DeleteIcon}
                alt="Delete icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  if (activeTab === Tabs.SKILLS) {
                    setSelectedSkill(item as Skill)
                    setIsDeleteModalOpen(true)
                  }
                }}
              />
            </Flex>
          </Td>
        </Tr>
      ))}

      {activeTab === Tabs.SKILLS && isEditModalOpen && (
        <EditSkillModal closeModal={setIsEditModalOpen} />
      )}

      {activeTab === Tabs.SKILLS && isDeleteModalOpen && selectedSkill && (
        <DeleteSkillModal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false)
            setSelectedSkill(null)
          }}
          skillId={selectedSkill.id}
          onDeleteSuccess={(deletedId) => {
            setData((prevData) =>
              prevData.filter((skill) => (skill as Skill).id !== deletedId)
            )
          }}
        />
      )}
    </>
  )
}
