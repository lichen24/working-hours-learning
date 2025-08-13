import { ProjectStatus } from "@/types/project/enums"
import { Box, Flex, Text } from "@chakra-ui/react"

const statusConfig = {
  [ProjectStatus.UPCOMING]: {
    text: "Upcoming",
    color: "orange.100",
    textColor: "firma.orange",
  },
  [ProjectStatus.ONGOING]: {
    text: "Ongoing",
    color: "green.100",
    textColor: "firma.green",
  },
  [ProjectStatus.COMPLETED]: {
    text: "Completed",
    color: "blue.100",
    textColor: "blue.600",
  },
}

interface Props {
  status?: ProjectStatus
  dateText?: string
  date?: Date
}

export const ProjectStatusTag = ({ status }: Props) => {
  return (
    <Box
      display="inline-block"
      p="6%"
      px="10%"
      bg={statusConfig[status!].color}
      borderRadius="full"
    >
      <Text color={statusConfig[status!].textColor}>
        {statusConfig[status!].text}
      </Text>
    </Box>
  )
}

export const ProjectDateTag = ({ date, dateText }: Props) => {
  return (
    <Flex direction="row" alignItems="center" gap="0.5rem" w="full" wrap="wrap">
      <Text color="firma.shade">{dateText}:</Text>

      <Box
        p="4%"
        px="10%"
        bg="#F2F2F2"
        borderRadius="full"
        border="1px solid lightgray"
      >
        <Text>{new Date(date!).toLocaleDateString()}</Text>
      </Box>
    </Flex>
  )
}
