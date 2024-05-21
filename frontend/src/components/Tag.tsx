import { Box } from "@chakra-ui/react"

interface TagProps {
  text: string
  gategory?: string
}

export const Tag: React.FC<TagProps> = ({ text, gategory }) => {
  let bg = "shade.100"
  let borderColor = "#E2E8F0"
  let color = "firma.text"

  if (gategory) {
    if (gategory === "projectType") {
      switch (text) {
        case "Internal":
          bg = "#E6F7FA"
          borderColor = "#B3E7EF"
          break
        case "External":
          bg = "#FBECD1"
          borderColor = "#DE9E21"
          break
      }
    } else if (gategory === "projectStatus") {
      bg = "transparent"
      switch (text) {
        case "Ongoing":
          borderColor = "#2F953F"
          color = "#2F953F"
          break
        case "Upcoming":
          borderColor = "#DE9E21"
          color = "#DE9E21"
          break
        case "Ended":
          borderColor = "#FD4646"
          color = "#FD4646"
          break
      }
    } else if (gategory === "positions") {
      bg = "transparent"
      switch (text) {
        case "Open positions":
          borderColor = "#6473FF"
          color = "#6473FF"
          break
        case "No open positions":
          borderColor = "#FD4646"
          color = "#FD4646"
          break
      }
    } else if (gategory === "participantsNumber") {
      bg = "transparent"
      borderColor = "#6473FF"
      color = "#6473FF"
    }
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
      flexShrink={0}
    >
      {text}
    </Box>
  )
}
