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
import {
  dateAndTimeFormat,
  dateFormat,
  dayAndMonthFormat,
} from "../../utils/date-utils"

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
    <Menu>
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

      <MenuList>
        {notifications.map((notification) => (
          <Flex key={notification.id} direction={"column"} wrap={"wrap"}>
            <Text>{notification.title}</Text>
            <Text>{notification.content}</Text>
            <Text>{dateFormat(notification.createdAt)}</Text>
            <Text>{dateAndTimeFormat(notification.createdAt)}</Text>
            <Text>{dayAndMonthFormat(notification.createdAt)}</Text>
          </Flex>
        ))}
      </MenuList>
    </Menu>
  )
}
