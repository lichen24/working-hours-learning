import { AdminLayout } from "@/Layouts/admin"
import { Button, Flex, Heading } from "@chakra-ui/react"
import { useState } from "react"

import { AdminSettingsTable } from "./components/adminsettings-table"
import { CreateRoleModal } from "./components/create-role-modal"
import { CreateSkillModal } from "./components/create-skill-modal"

export const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState("User Management")
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px">
        <Flex justifyContent="space-between">
          <Heading p="7"> Admin Settings </Heading>
          <Button
            w="200px"
            h="50px"
            my="5"
            onClick={() => setOpenModal(true)}
            display={activeTab === "User Management" ? "none" : "inline-block"}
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
