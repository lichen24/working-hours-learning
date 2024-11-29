import { ReactNode, useState } from "react"
import { Box, Flex, Spacer } from "@chakra-ui/react"
import { SearchBar } from "../pages/admin/components/searchbar"
import { NotificationMenu } from "../components/navbar/notification-menu"
import { AdminProfileMenu } from "../pages/admin/components/admin-profile-menu"

interface AdminLayoutProps {
  children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const windowWidth = 1920

  return (
    <Flex bg="white" minH="100vh">
      <Flex
        ml="340px"
        w={`${windowWidth - 340}px`}
        direction="column"
        px="20px"
      >
        <Flex mt="27px" align="center" justifyContent="flex-start" gap="10px">
          <SearchBar />
          <Spacer />
          <Box
            position={{ base: "fixed", "1920px": "static" }}
            top="27px"
            right="20px"
            display="flex"
            gap="10px"
          >
            <NotificationMenu />
            <AdminProfileMenu />
          </Box>
        </Flex>

        <Box mt="20px">{children}</Box>
      </Flex>
    </Flex>
  )
}
