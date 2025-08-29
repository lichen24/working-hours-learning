import DeleteIcon from "@/assets/admin-delete-icon.png"
import EditIcon from "@/assets/admin-edit-icon.png"
import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { Account } from "@/types/user/response"
import { Divider, Flex, Img, Td, Tr } from "@chakra-ui/react"
import { useState } from "react"
import { Tabs } from "./admin-settings-table"
import { DeleteRoleModal } from "./delete-role-modal"
import { DeleteSkillModal } from "./delete-skill-modal"
import { DeleteUserModal } from "./delete-user-modal"
import { EditRoleModal } from "./edit-role-modal"
import { EditSkillModal } from "./edit-skill-modal"
import { EditUserModal } from "./edit-user-modal"

interface Props {
  activeTab: Tabs
  data: (Account | Role | Skill)[]
  onDeleteSuccess: (deletedId: string) => void
  onUpdateSuccess: (updatedSkill: Skill) => void
}

export const AdminTableContent = ({
  activeTab,
  data,
  onDeleteSuccess,
  onUpdateSuccess,
}: Props) => {
  const [isEditSkillModalOpen, setIsEditSkillModalOpen] = useState(false)
  const [isDeleteSkillModalOpen, setIsDeleteSkillModalOpen] = useState(false)
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false)
  const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<Account>()
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [isEditRoleModalOpen, setIsEditRoleModalOpen] = useState(false)
  const [isDeleteRoleModalOpen, setIsDeleteRoleModalOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<Role>()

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

          {activeTab === Tabs.USER_MANAGEMENT && (
            <Td>{(item as Account).privilege}</Td>
          )}
          {activeTab === Tabs.ROLES && <Td>{(item as Role).type}</Td>}
          {activeTab === Tabs.SKILLS && <Td>{(item as Skill).type}</Td>}

          <Td>
            <Flex gap="5%" h="1rem" w="100%">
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
                  if (activeTab === Tabs.USER_MANAGEMENT) {
                    setSelectedUser(item as Account)
                    setIsEditUserModalOpen(true)
                  }
                  if (activeTab === Tabs.ROLES) {
                    setSelectedRole(item as Role)
                    setIsEditRoleModalOpen(true)
                  }
                }}
              />
              {/* Hide delete modal for this version, will be available later*/}
              {activeTab !== Tabs.USER_MANAGEMENT && (
                <>
                  <Divider orientation="vertical" />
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
                      {
                        /*
                      if (activeTab === Tabs.USER_MANAGEMENT) {
                        setSelectedUser(item as Account)
                        setIsDeleteUserModalOpen(true)
                      }
                        */
                      }
                      if (activeTab === Tabs.ROLES) {
                        setSelectedRole(item as Role)
                        setIsDeleteRoleModalOpen(true)
                      }
                    }}
                  />
                </>
              )}
            </Flex>
          </Td>
        </Tr>
      ))}

      {isEditUserModalOpen && selectedUser && (
        <EditUserModal
          setEditUserModalOpen={setIsEditUserModalOpen}
          selectedUser={selectedUser}
        />
      )}

      {isDeleteUserModalOpen && selectedUser && (
        <DeleteUserModal
          setDeleteUserModalOpen={setIsDeleteUserModalOpen}
          selectedUser={selectedUser}
        />
      )}

      {isEditRoleModalOpen && selectedRole && (
        <EditRoleModal
          setEditRoleModalOpen={setIsEditRoleModalOpen}
          selectedRole={selectedRole}
        />
      )}

      {isDeleteRoleModalOpen && selectedRole && (
        <DeleteRoleModal
          setDeleteRoleModalOpen={setIsDeleteRoleModalOpen}
          selectedRole={selectedRole}
        />
      )}

      {isEditSkillModalOpen && selectedSkill && (
        <EditSkillModal
          setEditSkillModalOpen={setIsEditSkillModalOpen}
          selectedSkill={selectedSkill}
          onDeleteSuccess={onDeleteSuccess}
          onUpdateSuccess={onUpdateSuccess}
        />
      )}

      {activeTab === Tabs.SKILLS && isDeleteSkillModalOpen && selectedSkill && (
        <DeleteSkillModal
          onClose={() => {
            setIsDeleteSkillModalOpen(false)
            setSelectedSkill(null)
          }}
          skillId={selectedSkill.id}
          onDeleteSuccess={onDeleteSuccess}
        />
      )}
    </>
  )
}
