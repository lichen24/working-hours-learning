import { Box } from "@chakra-ui/react"
import { capitalize } from "../utils/text-utils"

interface Props {
  text: string
  category?: string
}

export const Tag = ({ text, category }: Props) => {
  let bg = "#F8F9FA"
  let borderColor = "#E9ECEF"
  let color = "firma.text"

  switch (category) {
    case "projectType":
      switch (text.toLowerCase()) {
        case "internal":
          bg = "#E6F7FA"
          borderColor = "#B3E7EF"
          break
        case "external":
          bg = "#FBECD1"
          borderColor = "#DE9E21"
          break
      }
      break

    case "projectStatus":
      bg = "transparent"
      switch (text.toLowerCase()) {
        case "ongoing":
          borderColor = "#2F953F"
          color = "#2F953F"
          break
        case "upcoming":
          borderColor = "#DE9E21"
          color = "#DE9E21"
          break
        case "completed":
          borderColor = "#FD4646"
          color = "#FD4646"
          break
      }
      break

    case "positions":
      bg = "transparent"
      switch (text.toLowerCase()) {
        case "open positions":
          borderColor = "#6473FF"
          color = "#6473FF"
          break
      }
      break

    case "participantsNumber":
      bg = "transparent"
      borderColor = "#6473FF"
      color = "#6473FF"
      break

    default:
      break
  }

  return (
    <Box
      h={"34px"}
      bg={bg}
      color={color}
      borderRadius={"full"}
      border={`1px solid ${borderColor}`}
      px={"20px"}
      py={"5px"}
      mx={"10px"}
      my={"5px"}
      fontSize={"14px"}
      fontWeight={500}
      lineHeight={"22px"}
      flexShrink={0}
      w={"fit-content"}
      whiteSpace="nowrap"
    >
      {capitalize(text)}
    </Box>
  )
}
