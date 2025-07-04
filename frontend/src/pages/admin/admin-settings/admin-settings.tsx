import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
import { AdminSettingsTable, Tabs } from "./components/admin-settings-table"
import { CreateRoleModal } from "./components/create-role-modal"
import { CreateSkillModal } from "./components/create-skill-modal"

export const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState<Tabs>(Tabs.USER_MANAGEMENT)
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px">
        <Flex justifyContent="space-between">
          <AdminHeader title="Admin Settings" />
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

        <AdminSettingsTable setActiveTab={setActiveTab} activeTab={activeTab} />

        {/* Show the modal for Roles or Skills */}
        {openModal &&
          (activeTab === "Roles" ? (
            <CreateRoleModal closeModal={setOpenModal} />
          ) : activeTab === "Skills" ? (
            <CreateSkillModal closeModal={setOpenModal} />
          ) : null)}
      </Flex>
    </AdminLayout>
  )
}
