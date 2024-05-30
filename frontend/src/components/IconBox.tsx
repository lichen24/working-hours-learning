import { ReactNode } from "react"
import { Box } from "@chakra-ui/react"

interface IconBoxProps {
  icon: ReactNode
}

export const IconBox: React.FC<IconBoxProps> = ({ icon }) => {
  // Used for example in the SearchBar filters

  return (
    <Box
      bg={"#F8F9FA"}
      border={"1px solid #E9ECEF"}
      borderRadius={"full"}
      w={"40px"}
      h={"40px"}
      m={"4px"}
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexShrink={0}
    >
      {icon}
    </Box>
  )
}
