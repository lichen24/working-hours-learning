import { checkboxAnatomy } from "@chakra-ui/anatomy"
import { createMultiStyleConfigHelpers, defineStyle } from "@chakra-ui/react"

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(checkboxAnatomy.keys)

const rounded = definePartsStyle({
  control: {
    borderRadius: "20%",
    borderColor: "shade.400",
    padding: "5%",
  },
})

const circular = definePartsStyle({
  control: defineStyle({
    borderRadius: "full",
    borderColor: "shade.400",
    _checked: {
      bg: "white",
    },
  }),
})

export const Checkbox = defineMultiStyleConfig({
  variants: {
    rounded: rounded,
    circular: circular,
  },
})
