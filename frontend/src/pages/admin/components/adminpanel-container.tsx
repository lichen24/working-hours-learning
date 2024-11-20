import { ReactNode } from "react"
import { AdminPanel } from "./AdminPanel"
import { Flex } from "@chakra-ui/react"

interface AdminPanelContainerProps {
  children: ReactNode
}

export const AdminPanelContainer = ({ children }: AdminPanelContainerProps) => {
  return (
    <Flex bg="white" minH="100vh" position="relative">
      <Flex
        direction="column"
        w="340px"
        bg="white"
        borderRight="1px solid #EBEDF0"
        position="fixed"
        left="0"
        top="0"
        zIndex="1"
      >
        <AdminPanel />
      </Flex>
      {children}
    </Flex>
  )
}
