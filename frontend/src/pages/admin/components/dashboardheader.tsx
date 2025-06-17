import { Text, Box } from "@chakra-ui/react"

interface DashboardHeaderProps {
  title: string
}

export const DashboardHeader = ({ title }: DashboardHeaderProps) => {
  return (
    <Box>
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
