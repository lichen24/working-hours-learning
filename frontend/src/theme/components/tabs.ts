import { tabsAnatomy } from "@chakra-ui/anatomy"
import { createMultiStyleConfigHelpers } from "@chakra-ui/react"

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(tabsAnatomy.keys)

// define the base component styles
const baseStyle = definePartsStyle({
  // define the part you're going to style
  tab: {
    // base styles
    _text: {},
    // variants
    _selected: {
      color: "firma.main",
      borderBottom: "3px solid",
    },
  },
  tabpanel: {
    width: "full",
    display: "flex",
    flexWrap: "wrap",
    px: 0,
  },
})

// export the component theme
export const Tabs = defineMultiStyleConfig({ baseStyle })
