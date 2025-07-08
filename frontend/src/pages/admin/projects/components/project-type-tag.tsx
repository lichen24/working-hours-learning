import { Tag } from "@chakra-ui/react"
import { ProjectType } from "@/types/project/enums"
const projectTypeSetup = {
  [ProjectType.INTERNAL]: {
    bgColor: "#E6F7FA",
    text: "Internal",
    textColor: "#B3E7EF",
  },
  [ProjectType.EXTERNAL]: {
    bgColor: "#FBECD1",
    text: "External",
    textColor: "#D4A200",
  },
} as const

interface ProjectTypeTagProps {
  type: ProjectType
}

export const projectTypeTag = ({ type }: ProjectTypeTagProps) => {
  const config = projectTypeSetup[type] ?? {
    bgColor: "#FFFFFF",
    text: type,
    textColor: "#000000",
  }

  return (
    <Tag
      bgColor={config.bgColor}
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
