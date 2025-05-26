import { Box, Flex } from "@chakra-ui/react"
import { ReactNode } from "react"
import { NotificationMenu } from "../components/navbar/notification-menu"
import { AdminProfileMenu } from "../pages/admin/components/admin-profile-menu"
import { AdminPanel } from "../pages/admin/components/AdminPanel"
import { SearchBar } from "../pages/admin/components/searchbar"

interface AdminLayoutProps {
  children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <Flex bg="white" minH="100vh" w="100%">
      <Flex maxW="1920px" w="100%">
        <AdminPanel />
        <Flex direction="column" px="20px" flex="1" minW="300px">
          <Flex mt="27px" align="center" justify="space-between" gap="10px">
            <SearchBar />
            <Flex gap="10px">
              <NotificationMenu />
              <AdminProfileMenu />
            </Flex>
          </Flex>
          <Box mt="20px">{children}</Box>
        </Flex>
      </Flex>
    </Flex>
  )
}
