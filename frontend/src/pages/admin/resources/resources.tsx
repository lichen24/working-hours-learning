import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Flex } from "@chakra-ui/react"
import { ResourcesTableContent } from "./components/resources-table-content"

export const Resources = () => {
  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" mx="auto">
        <AdminHeader title="Resources" />
        <ResourcesTableContent />
      </Flex>
    </AdminLayout>
  )
}
