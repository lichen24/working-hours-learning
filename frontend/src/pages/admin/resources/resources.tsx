import { AdminLayout } from "@/layouts/admin"
import { Flex, Heading } from "@chakra-ui/react"
import { ResourcesTableContent } from "./components/resources-table-content"

export const Resources = () => {
  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" mx="auto">
        <Heading p="7">Resources</Heading>
        <ResourcesTableContent />
      </Flex>
    </AdminLayout>
  )
}
