import { Flex, Heading } from "@chakra-ui/react"
import { AdminPanelContainer } from "@/pages/admin/components/adminpanel-container"
import { AdminLayout } from "@/Layouts/admin"
import { ResourcesTableContent } from "./components/resources-table-content"

export const Resources = () => {
  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column" maxW="1540px" mx="auto">
          <Heading p="7">Resources</Heading>
          <ResourcesTableContent />
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
