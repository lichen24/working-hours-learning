import { Flex } from "@chakra-ui/react"
import { AdminPanel } from "../admin/components/AdminPanel"

const Dashboard = () => {
  return (
    <Flex minH="100vh">
      <AdminPanel />
    </Flex>
  )
}

export { Dashboard }
