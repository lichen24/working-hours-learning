import { menuAnatomy } from "@chakra-ui/anatomy"
import { createMultiStyleConfigHelpers } from "@chakra-ui/react"

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys)

// define the base component styles
const baseStyle = definePartsStyle({
  // define the part you're going to style
  button: {
    // this will style the MenuButton component
  },
  list: {
    // this will style the MenuList component
    py: "4",
    borderRadius: "xl",
    boxShadow: "md",
    border: "none",
    bg: "white",
  },
  item: {
    // this will style the MenuItem and MenuItemOption components
    color: "black",
    _hover: {
      bg: "shade.100",
    },
    _focus: {
      bg: "shade.100",
    },
  },
  groupTitle: {
    // this will style the text defined by the title prop
    // in the MenuGroup and MenuOptionGroup components
  },
  command: {
    // this will style the text defined by the command
    // prop in the MenuItem and MenuItemOption components
  },
  divider: {
    // this will style the MenuDivider component
  },
})
// export the base styles in the component theme
export const Menu = defineMultiStyleConfig({ baseStyle })
