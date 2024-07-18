import { defineStyleConfig } from "@chakra-ui/react"

export const Button = defineStyleConfig({
  baseStyle: {
    borderRadius: "full",
    backgroundColor: "firma.main",
    color: "white",
    fontWeight: "500",
    margin: "4px",
    border: "1px solid #6473FF",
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
      bg: "firma.orange",
      color: "white",
      border: "1px solid #DE9E21",
      _hover: {
        bg: "white",
        color: "firma.orange",
        border: "1px solid #DE9E21",
      },
    },
    green: {
      bg: "firma.green",
      color: "white",
      border: "1px solid #2F953F",
      _hover: {
        bg: "white",
        color: "firma.green",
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
    gentleWhite: {
      bg: "white",
      color: "black",
      border: "1px solid #E9ECEF",
      shadow: "0px 1px 1px rgba(0, 0, 0, 0.1)",
      _hover: {
        bg: "#F8F9FA",
        color: "black",
        border: "1px solid #E9ECEF",
        shadow: "0px 2px 2px rgba(0, 0, 0, 0.1)",
      },
    },
  },
})
