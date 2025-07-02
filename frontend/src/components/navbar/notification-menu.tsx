import { useAuth } from "@/hooks/use-auth"
import { notificationAPI } from "@/services/API/notification"
import { Notification } from "@/types/notification/response"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Divider,
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { BsBell } from "react-icons/bs"
import { dateFormat } from "../../utils/date-utils"

export const NotificationMenu = () => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadNotifications, setUnreadNotifications] = useState<number>(0)

  useEffect(() => {
    const loadData = async () => {
      try {
        const notifications = await notificationAPI.getAll()
        setNotifications(notifications)
        setUnreadNotifications(
          notifications.filter((notification) => !notification.isRead).length
        )
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load notifications, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
  }, [])

  const markNotificationAsRead = async ({ id }: Notification) => {
    try {
      await notificationAPI.markAsReadById(id)

      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === id
            ? { ...notification, isRead: true }
            : notification
        )
      )

      setUnreadNotifications((prev) => Math.max(0, prev - 1))
    } catch (error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description: "Failed to mark notification as read",
      })
    }
  }

  const markAllNotificationsAsRead = async () => {
    try {
      await notificationAPI.markAsReadAll()

      setNotifications((prev) =>
        prev.map((notification) => ({ ...notification, isRead: true }))
      )

      setUnreadNotifications(0)
    } catch (error) {
      displayErrorToast(error, null, {
        title: "Something went wrong",
        description: "Failed to mark notifications as read",
      })
    }
  }

  return (
    <Menu isLazy>
      <Box position={"relative"}>
        <MenuButton
          as={IconButton}
          aria-label="Notification Menu"
          bg={"transparent"}
          border={"none"}
          color={"black"}
          size={"lg"}
          _hover={{ bg: "gray.100" }}
          fontSize={"20px"}
          icon={<BsBell />}
        />

        {unreadNotifications > 0 && (
          <Box
            position={"absolute"}
            h={"25px"}
            w={"25px"}
            top={"-3px"}
            right={"-2px"}
            borderRadius={"full"}
            fontSize={"15px"}
            bg={"firma.main"}
            color={"white"}
            textAlign={"center"}
            alignContent={"center"}
          >
            {unreadNotifications}
          </Box>
        )}
      </Box>

      <MenuList w={"400px"}>
        <Flex
          justify={"space-between"}
          boxShadow={"0px 2px 0px #E9ECEF"}
          mb={"2px"}
        >
          <Text fontSize={"18px"} fontWeight={600} px={"14px"} pb={"10px"}>
            Notifications
          </Text>

          <Text
            px={"14px"}
            pb={"10px"}
            cursor={"pointer"}
            color={"firma.main"}
            fontWeight={600}
            onClick={markAllNotificationsAsRead}
          >
            Mark all as read
          </Text>
        </Flex>

        <Flex maxH={"300px"} overflowY={"scroll"} direction={"column"}>
          {notifications.map((notification) => (
            <Flex key={notification.id} direction={"column"}>
              <Flex
                direction={"column"}
                px={"14px"}
                py={"5px"}
                borderLeft={notification.isRead ? "none" : "4px solid #6473FF"}
                pl={notification.isRead ? "18px" : "14px"}
                bg={notification.isRead ? "white" : "#6473FF20"}
                _hover={{
                  boxShadow: "0px 0px 4px #6473FF50",
                  cursor: "pointer",
                }}
                onClick={() => markNotificationAsRead(notification)}
              >
                <Text fontWeight={500}>
                  {notification.title} - {notification.content}
                </Text>

                <Text fontSize={"14px"}>
                  {dateFormat(notification.createdAt)}
                </Text>
              </Flex>

              <Divider borderColor={"firma.shade"} />
            </Flex>
          ))}
        </Flex>
      </MenuList>
    </Menu>
  )
}
