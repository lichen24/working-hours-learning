import { defineStyleConfig } from "@chakra-ui/react"

export default defineStyleConfig({
  baseStyle: {
    borderRadius: "full",
    backgroundColor: "firma.main",
    color: "white",
    fontWeight: "500",
    margin: "4px",
    _hover: {
      backgroundColor: "white",
      color: "firma.main",
      border: "1px solid #6473FF",
    },
  },
  defaultProps: {
    colorScheme: "",
  },
  variants: {
    orange: {
      bg: "firma.external",
      color: "white",
      _hover: {
        bg: "white",
        color: "firma.external",
        border: "1px solid #DE9E21",
      },
    },
    green: {
      bg: "firma.ongoing",
      color: "white",
      _hover: {
        bg: "white",
        color: "firma.ongoing",
        border: "1px solid #2F953F",
      },
    },
    white: {
      bg: "white",
      color: "firma.main",
      border: "1px solid #6473FF",
      _hover: {
        bg: "firma.main",
        color: "white",
        border: "1px solid #6473FF",
      },
    },
  },
})
