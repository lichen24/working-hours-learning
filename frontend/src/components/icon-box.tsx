import { Box } from "@chakra-ui/react"

interface Props {
  icon: React.ReactNode
  size?: string
}

export const IconBox = ({ icon, size = "40px" }: Props) => {
  // Used for example in the SearchBar filters
  return (
    <Box
      bg={"#F8F9FA"}
      border={"1px solid #E9ECEF"}
      borderRadius={"full"}
      w={size}
      h={size}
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
