import { Box } from "@chakra-ui/react"

interface StatusIndicatorProps {
  text: string
  gategory?: string
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  text,
  gategory,
}) => {
  let bg = "shade.100"
  let borderColor = "#E2E8F0"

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
    }
  }

  return (
    <Box
      h={"34px"}
      bg={bg}
      color={"firma.text"}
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
