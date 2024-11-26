import { Box, Text } from "@chakra-ui/react"
// Not for this scope.
// TODO LATER in the FUTURE
export const RecentActivity = () => {
  return (
    <Box
      w="400px"
      h="608px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      pt="16px"
      pl="24px"
      pr="24px"
      pb="24px"
      borderRadius="8px"
    >
      <Text
        fontStyle="Poppins"
        fontSize="24px"
        color="#5C6066"
        fontWeight="500"
        mb="24px"
      >
        Recent Activity
      </Text>
    </Box>
  )
}
