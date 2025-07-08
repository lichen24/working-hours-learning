import { Tag } from "@chakra-ui/react"
import { ProjectStatus } from "@/types/project/enums"
const projectStatusSetup = {
  [ProjectStatus.ONGOING]: {
    bgColor: "#CCFFD4",
    text: "Ongoing",
    textColor: "#2F953F",
  },
  [ProjectStatus.COMPLETED]: {
    bgColor: "#2185D0",
    text: "Completed",
    textColor: "#FFFFFF",
  },
  [ProjectStatus.UPCOMING]: {
    bgColor: "#FFEECC",
    text: "Upcoming",
    textColor: "#DE9E21",
  },
} as const

interface ProjectStatusTagProps {
  status: ProjectStatus
}

export const projectStatusTag = ({ status }: ProjectStatusTagProps) => {
  const config = projectStatusSetup[status] ?? {
    bgColor: "#FFFFFF",
    text: status,
    textColor: "#000000",
  }

  return (
    <Tag
      bgColor={config.bgColor}
      color={config.textColor}
      border="1px"
      borderRadius="150px"
      borderColor={config.textColor}
      justifyContent="center"
      w="115px"
      h="40px"
    >
      {config.text}
    </Tag>
  )
}
