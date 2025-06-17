import { notificationAPI } from "@/services/API/notification"
import { Notification } from "@/types/notification/response"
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
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadNotifications, setUnreadNotifications] = useState<number>(0)

  const fetchNotificationsData = async () => {
    const data: Notification[] = await notificationAPI.getAll()

    setNotifications(data)

    setUnreadNotifications(
      data.filter((notification) => !notification.isRead).length
    )
  }

  // single notification read
  const markNotificationAsRead = async (id: string, optional?: any) => {
    try {
      await notificationAPI.markAsReadById(id)
      setNotifications((prev) =>
        prev.map((notif) =>
          notif.id === id ? { ...notif, isRead: true } : notif
        )
      )
      setUnreadNotifications((prev) => Math.max(0, prev - 1))

      // Url checker

      const RedirectURL = extractUrls(optional.content)
      if (RedirectURL.length !== 0) {
        // window.location.href = RedirectURL[0];
        //if in content ONLY SINGLE url is avaible than redirect to the perticular url otherwise not redirect to multiple
        window.open(RedirectURL[0], "_blank", "noopener,noreferrer")
      }
    } catch (error) {
      console.error(`Error marking notification ${id} as read:`, error)
    }
  }

  // All notification Read
  const markAllNotificationsAsRead = async () => {
    try {
      await notificationAPI.markAsReadAll()
      setNotifications((prev) =>
        prev.map((notif) => ({ ...notif, isRead: true }))
      )
      setUnreadNotifications(0)
    } catch (error) {
      console.error("Error marking all notifications as read:", error)
    }
  }

  // URL Check
  const extractUrls = (text: string): string[] => {
    const urlRegex = /(https?:\/\/[^\s]+)/g
    return text.match(urlRegex) || []
  }

  useEffect(() => {
    fetchNotificationsData()
  }, [])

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
                onClick={() =>
                  markNotificationAsRead(notification.id, notification)
                }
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
