import { DashboardProjectCount } from "@/types/statistics/response"
import { Box, SimpleGrid, Text } from "@chakra-ui/react"

interface Props {
  stats: DashboardProjectCount
}
export const ProjectStatbox = ({ stats }: Props) => {
  const boxOne = [
    {
      color: "#CCEDFF",
      label: "Total Projects",
      value: stats.total,
      colorTwo: "#34789E",
    },
    {
      color: "#CCFFD4",
      label: "Ongoing",
      value: stats.ONGOING,
      colorTwo: "#2F953F",
    },
    {
      color: "#FFEECC",
      label: "Upcoming",
      value: stats.UPCOMING,
      colorTwo: "#DE9E21",
    },
    {
      color: "#6473FF",
      label: "Completed",
      value: stats.COMPLETED,
      colorTwo: "#FFFFFF",
    },
  ]

  return (
    <Box
      w="664px"
      h="172px"
      left="357px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      borderRadius="8px"
      p="15px"
    >
      <Text
        fontStyle="Poppins"
        fontSize="24px"
        color="#8385A4"
        fontWeight="500"
        mb="10px"
        lineHeight="36px"
      >
        Project Progress ({new Date().getFullYear()})
      </Text>

      <SimpleGrid columns={4} spacing={1}>
        {boxOne.map((box, index) => (
          <Box
            key={index}
            w="147px"
            h="93px"
            bg={box.color}
            borderRadius="8px"
            border={`1px solid ${box.colorTwo}`}
            position="relative"
            p="10px"
          >
            <Text
              position="absolute"
              top="15px"
              left="20px"
              fontSize="24px"
              fontWeight="500"
              color={box.colorTwo}
              fontStyle="Poppins"
            >
              {box.value}
            </Text>

            <Text
              position="absolute"
              bottom="10px"
              left="20px"
              fontSize="16px"
              color={box.colorTwo}
              fontWeight="500"
              fontStyle="Poppins"
            >
              {box.label}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}
