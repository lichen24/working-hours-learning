import { Text, Box } from "@chakra-ui/react"

interface DashboardHeaderProps {
  title: string
}

export const DashboardHeader = ({ title }: DashboardHeaderProps) => {
  return (
    <Box position="absolute" top="121px" left="374px">
      <Text
        color="#000000"
        fontStyle="Poppins"
        fontSize="35px"
        fontWeight={600}
      >
        {title}
      </Text>
    </Box>
  )
}
