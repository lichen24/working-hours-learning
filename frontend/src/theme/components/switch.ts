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
    bg: "#9EACAE",
    _checked: {
      bg: "white",
      _after: {
        content: "\"✔\"",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "15px",
        color: "firma.green",
        width: "100%",
        height: "100%",
      },
    },
  },
  track: {
    bg: "#E7EAEB",
    border: "1px solid",
    borderColor: "#617275",
    _checked: {
      bg: "firma.green",
      borderColor: "firma.green",
    },
    _hover: {
      borderColor: "#617275",
    },
  },
})

export const Switch = defineMultiStyleConfig({
  baseStyle,
  variants: {
    green: greenBaseStyle,
  },
})
