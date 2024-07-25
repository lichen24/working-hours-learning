import { Box } from "@chakra-ui/react"

interface Props {
  icon: React.ReactNode
}

export const IconBox = ({ icon }: Props) => {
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
