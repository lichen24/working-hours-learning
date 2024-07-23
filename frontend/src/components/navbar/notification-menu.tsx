import { BellIcon } from "@chakra-ui/icons" // TODO - replace with your icon
import {
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react"

export const NotificationMenu = () => {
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
        <BellIcon />
      </MenuButton>
      <MenuList>
        <MenuItem>Notification 1</MenuItem>
        <MenuItem>Notification 2</MenuItem>
        <MenuItem>Notification 3</MenuItem>
      </MenuList>
    </Menu>
  )
}
