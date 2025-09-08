import { ProjectStatus, ProjectType } from "@/types/project/enums"
import { Box, Flex, Text } from "@chakra-ui/react"

const projectTypeConfig = {
  [ProjectType.EXTERNAL]: {
    text: "External",
    color: "#FBECD1",
    borderColor: "#DE9E21",
  },
  [ProjectType.INTERNAL]: {
    text: "Internal",
    color: "#E6F7FA",
    borderColor: "#B3E7EF",
  },
}

interface ProjectTypeProps {
  type: ProjectType
}

export const ProjectTypeTag = ({ type }: ProjectTypeProps) => {
  return (
    <Box
      p="4%"
      px="10%"
      display="inline-block"
      bg={projectTypeConfig[type].color}
      borderRadius="full"
      borderColor={projectTypeConfig[type].borderColor}
      borderWidth="1px"
    >
      <Text>{projectTypeConfig[type].text}</Text>
    </Box>
  )
}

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

interface ProjectStatusProps {
  status: ProjectStatus
}

export const ProjectStatusTag = ({ status }: ProjectStatusProps) => {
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

interface ProjectDateProps {
  dateText: string
  date: Date
}

export const ProjectDateTag = ({ date, dateText }: ProjectDateProps) => {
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
