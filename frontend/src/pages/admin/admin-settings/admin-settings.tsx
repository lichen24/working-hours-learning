import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Button, Flex } from "@chakra-ui/react"
import { useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { AdminSettingsTable, Tabs } from "./components/admin-settings-table"
import { CreateRoleModal } from "./components/create-role-modal"
import { CreateRoleTypeModal } from "./components/create-role-type-modal"
import { CreateSkillModal } from "./components/create-skill-modal"
import { DeleteRoleTypeModal } from "./components/delete-type-modal"

export const AdminSettings = () => {
  const search = useSearch({ from: "/admin/settings" })
  const activeTab = (search.tab as Tabs) ?? Tabs.USER_MANAGEMENT
  const [openModal, setOpenModal] = useState(false)
  const [openTypeModal, setOpenTypeModal] = useState(false)
  const [deleteTypeModal, setDeleteTypeModal] = useState(false)

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px">
        <Flex justifyContent="space-between">
          <AdminHeader title="Admin Settings" />
          <Flex>
            <Button
              w="200px"
              h="50px"
              my="5"
              onClick={() => setOpenTypeModal(true)}
              display={activeTab !== Tabs.ROLES ? "none" : "inline-block"}
            >
              Create Role type
            </Button>
            <Button
              w="200px"
              h="50px"
              my="5"
              onClick={() => setDeleteTypeModal(true)}
              display={activeTab !== Tabs.ROLES ? "none" : "inline-block"}
            >
              Remove Role type
            </Button>
            <Button
              w="200px"
              h="50px"
              my="5"
              onClick={() => setOpenModal(true)}
              display={
                activeTab === Tabs.USER_MANAGEMENT ? "none" : "inline-block"
              }
            >
              {/* Only show button for Roles and Skills */}
              {activeTab === "Roles"
                ? "Add Role"
                : activeTab === "Skills"
                  ? "Add Skill"
                  : null}
            </Button>
          </Flex>
        </Flex>

        <AdminSettingsTable />

        {/* Show the modal for Roles or Skills */}
        {openModal &&
          (activeTab === "Roles" ? (
            <CreateRoleModal closeModal={setOpenModal} />
          ) : activeTab === "Skills" ? (
            <CreateSkillModal closeModal={setOpenModal} />
          ) : null)}
        {openTypeModal && <CreateRoleTypeModal closeModal={setOpenTypeModal} />}
        {deleteTypeModal && (
          <DeleteRoleTypeModal closeModal={setDeleteTypeModal} />
        )}
      </Flex>
    </AdminLayout>
  )
}
