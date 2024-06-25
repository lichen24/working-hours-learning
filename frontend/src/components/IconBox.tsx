import { Box } from "@chakra-ui/react"

// Used for example in the SearchBar filters
export const IconBox = ({ icon }: { icon: React.ReactNode }) => {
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
