import { LinkIcon } from "@chakra-ui/icons"
import {
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react"

export const LinksMenu = () => {
  return (
    <Menu>
      <MenuButton
        as={IconButton}
        color={"black"}
        bg={"transparent"}
        border={"none"}
        px={"4px"}
        h={"48px"}
        _hover={{ bg: "gray.100" }}
        icon={<LinkIcon />}
      />

      <MenuList>
        <MenuItem
          as="a"
          href="https://git.dc.turkuamk.fi/thefirma"
          target="_blank"
          rel="noopener noreferrer"
          fontSize={"16px"}
          px={"20px"}
          pb={"10px"}
        >
          GitLab
        </MenuItem>

        <MenuItem
          as="a"
          href="https://fi.linkedin.com/company/thefirmatuas"
          target="_blank"
          rel="noopener noreferrer"
          fontSize={"16px"}
          px={"20px"}
          pb={"10px"}
        >
          LinkedIn
        </MenuItem>

        <MenuItem
          as="a"
          href="https://discord.gg/QZWMggEhH4"
          target="_blank"
          rel="noopener noreferrer"
          fontSize={"16px"}
          px={"20px"}
          pb={"10px"}
        >
          Discord
        </MenuItem>
      </MenuList>
    </Menu>
  )
}
