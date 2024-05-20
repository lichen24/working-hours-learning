import { Box } from "@chakra-ui/react"

interface StatusIndicatorProps {
  text: string
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ text }) => {
  return (
    <Box
      h={"34px"}
      bg={"shade.100"}
      color={"firma.text"}
      borderRadius={"full"}
      border={"1px solid #E2E8F0"}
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
