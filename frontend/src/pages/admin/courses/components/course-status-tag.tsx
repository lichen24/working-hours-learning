import { Tag } from "@chakra-ui/react"
import { CourseStatus } from "@/types/course/enums"

const courseStatusSetup = {
  [CourseStatus.ONGOING]: {
    bgColor: "#CCFFD4",
    text: "Ongoing",
    textColor: "#2F953F",
  },
  [CourseStatus.COMPLETED]: {
    bgColor: "#FFB4B4",
    text: "Completed",
    textColor: "#EA3C3C",
  },
} as const

interface CourseStatusTagProps {
  status: CourseStatus
}

export const CourseStatusTag = ({ status }: CourseStatusTagProps) => {
  const config = courseStatusSetup[status] ?? {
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
