import { BellIcon } from "@chakra-ui/icons" // TODO - replace with our icon
import {
  Box,
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { fetchNotifications } from "../../services/api-services"
import { Notification } from "../../types/notification"
import { dateFormat } from "../../utils/date-utils"

export const NotificationMenu = () => {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadNotifications, setUnreadNotifications] = useState<number>(0)

  const fetchNotificationsData = async () => {
    const data: Notification[] = await fetchNotifications()
    setNotifications(data)
    setUnreadNotifications(
      data.filter((notification) => !notification.isRead).length
    )
  }

  useEffect(() => {
    fetchNotificationsData()
  }, [])

  return (
    <Menu isLazy>
      <MenuButton
        as={IconButton}
        aria-label="Notification Menu"
        bg={"transparent"}
        border={"none"}
        color={"black"}
        size={"lg"}
        _hover={{ bg: "gray.100" }}
      >
        {/* Unread notifications number icon */}
        {unreadNotifications > 0 && (
          <Box
            position={"absolute"}
            h={"25px"}
            w={"25px"}
            top={"-4px"}
            right={"-4px"}
            borderRadius={"full"}
            justifyContent={"center"}
            alignContent={"center"}
            fontSize={"15px"}
            bg={"firma.main"}
            color={"white"}
          >
            {unreadNotifications}
          </Box>
        )}

        <BellIcon />
      </MenuButton>

      <MenuList w={"400px"}>
        <Flex
          justify={"space-between"}
          boxShadow={"0px 2px 0px #E9ECEF"}
          mb={"2px"}
        >
          <Text fontSize={"18px"} fontWeight={600} px={"14px"} pb={"10px"}>
            Notifications
          </Text>

          <Text px={"14px"} pb={"10px"} color={"firma.main"} fontWeight={600}>
            Mark all as read
          </Text>
        </Flex>

        {notifications.map((notification) => (
          <>
            <Flex
              key={notification.id}
              direction={"column"}
              px={"14px"}
              py={"5px"}
              borderBottom="2px solid #E9ECEF"
              borderLeft={notification.isRead ? "none" : "4px solid #6473FF"}
              pl={notification.isRead ? "18px" : "14px"}
              _hover={{ bg: "gray.100", cursor: "pointer" }}
            >
              <Text fontWeight={500}>
                {notification.title} - {notification.content}
              </Text>

              <Text fontSize={"14px"}>
                {dateFormat(notification.createdAt)}
              </Text>
            </Flex>

            {/* <Divider borderColor={"#E9ECEF"} /> */}
          </>
        ))}
      </MenuList>
    </Menu>
  )
}
