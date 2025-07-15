import DeleteIcon from "@/assets/admin-delete-icon.png"
import EditIcon from "@/assets/admin-edit-icon.png"
import { Route } from "@/routes/admin/settings"
import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { Student } from "@/types/user/response"
import { Divider, Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { Tabs } from "./admin-settings-table"
import { DeleteSkillModal } from "./delete-skill-modal"
import { EditSkillModal } from "./edit-skill-modal"

export const AdminTableContent = ({ activeTab }: { activeTab: Tabs }) => {
  const { students, roles, skills } = Route.useLoaderData()
  const [data, setData] = useState<(Student | Role | Skill)[]>([])
  const [isEditSkillModalOpen, setIsEditSkillModalOpen] = useState(false)
  const [isDeleteSkillModalOpen, setIsDeleteSkillModalOpen] = useState(false)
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
            <Flex gap="5%" h="1rem">
              <Img
                src={EditIcon}
                alt="Edit icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  if (activeTab === Tabs.SKILLS) {
                    setSelectedSkill(item as Skill)
                    setIsEditSkillModalOpen(true)
                  }
                }}
              />
              <Divider orientation="vertical" colorScheme="gray" />
              <Img
                src={DeleteIcon}
                alt="Delete icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  if (activeTab === Tabs.SKILLS) {
                    setSelectedSkill(item as Skill)
                    setIsDeleteSkillModalOpen(true)
                  }
                }}
              />
            </Flex>
          </Td>
        </Tr>
      ))}

      {isEditSkillModalOpen && selectedSkill && (
        <EditSkillModal
          setEditSkillModalOpen={setIsEditSkillModalOpen}
          selectedSkill={selectedSkill}
          onDeleteSuccess={(deletedId) => {
            setData((prevData) =>
              prevData.filter((skill) => (skill as Skill).id !== deletedId)
            )
          }}
          onUpdateSuccess={(updatedSkill) => {
            setData((prev) =>
              prev.map((skill) => {
                if (skill.id === updatedSkill.id) return updatedSkill
                return skill
              })
            )
          }}
        />
      )}

      {activeTab === Tabs.SKILLS && isDeleteSkillModalOpen && selectedSkill && (
        <DeleteSkillModal
          onClose={() => {
            setIsDeleteSkillModalOpen(false)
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
