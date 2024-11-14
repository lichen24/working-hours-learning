import { Box, Grid, Text, SimpleGrid } from "@chakra-ui/react"
export const StudentStatistic = () => {
  const scrollData = [
    {
      label: "Intern (%)",
      color: "#6473FF",
      scrollColor: "#6473FF",
    },
    {
      label: "ICT Projects (%)",
      color: "#DE9E21",
      scrollColor: "#DE9E21",
    },
    {
      label: "Advanced ICT Project ()",
      color: "#2F953F",
      scrollColor: "#2F953F",
    },
  ]

  return (
    <Box
      w="412px"
      h="272px"
      left="357px"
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
        color="#8385A4"
        fontWeight="500"
      >
        Student Statistics
      </Text>
    </Box>
  )
}
