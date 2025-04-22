import { switchAnatomy } from "@chakra-ui/anatomy"
import { createMultiStyleConfigHelpers } from "@chakra-ui/react"

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(switchAnatomy.keys)

const baseStyle = definePartsStyle({
  thumb: {
    bg: "white",
  },
  track: {
    bg: "#8385A430",
    border: "2px solid",
    borderColor: "#8385A430",
    _hover: {
      borderColor: "#8385A450",
    },
    _checked: {
      bg: "firma.main",
    },
  },
})

const greenBaseStyle = definePartsStyle({
  thumb: {
    bg: "white",
  },
  track: {
    bg: "firma.green",
    _checked: {
      bg: "firma.green",
    },
  },
})

export const Switch = defineMultiStyleConfig({
  baseStyle,
  variants: {
    green: greenBaseStyle,
  },
})
