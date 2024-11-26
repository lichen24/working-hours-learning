import { ReactNode, useState } from "react"
import { Box, Flex, Spacer } from "@chakra-ui/react"
import { SearchBar } from "../pages/admin/components/searchbar"
import { NotificationMenu } from "../components/navbar/notification-menu"
import { ProfileMenu } from "../components/navbar/profile-menu"

interface AdminLayoutProps {
  children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [available, setAvailable] = useState(true)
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
          <NotificationMenu />

          {/* Needs fixing, no need to set availability for admin. */}
          <ProfileMenu available={available} setAvailable={setAvailable} />
        </Flex>

        <Box mt="20px">{children}</Box>
      </Flex>
    </Flex>
  )
}
