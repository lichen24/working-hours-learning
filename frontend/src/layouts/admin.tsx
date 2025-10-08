import { Box, Flex } from "@chakra-ui/react"
import type { ReactNode } from "react"
import { NotificationMenu } from "../components/navbar/notification-menu"
import { AdminPanel } from "../pages/admin/components/AdminPanel"
import { AdminProfileMenu } from "../pages/admin/components/admin-profile-menu"
import { SearchBar } from "../pages/admin/components/searchbar"

interface AdminLayoutProps {
  children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <Flex bg="white" minH="100vh" w="100%" justify="center">
      <Flex maxW="1920px" mx="auto" flex="1" w="100%" minH="0">
        <AdminPanel />
        <Flex direction="column" px="20px" flex="1" minW="300px">
          <Flex mt="27px" align="center" justify="space-between" gap="10px">
            <SearchBar />
            <Flex gap="10px">
              <NotificationMenu />
              <AdminProfileMenu />
            </Flex>
          </Flex>
          <Box mt="20px" flex="1" overflow="auto">
            {children}
          </Box>
        </Flex>
      </Flex>
    </Flex>
  )
}
