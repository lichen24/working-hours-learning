import { ProjectType } from "@/types/project/enums"
import { Box, Text } from "@chakra-ui/react"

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

interface Props {
  type: ProjectType
}

export const ProjectTypeTag = ({ type }: Props) => {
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
