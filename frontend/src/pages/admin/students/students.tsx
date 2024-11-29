import { Flex, Text, Heading } from "@chakra-ui/react"
import { AdminLayout } from "@/Layouts/admin"
import { AdminPanelContainer } from "../components/adminpanel-container"

export const Students = () => {
  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column">
          <Heading> Students </Heading>
          <Text> Students TODO </Text>
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
