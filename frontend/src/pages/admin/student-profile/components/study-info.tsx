import { Route } from "@/routes/admin/students/$studentId"
import { Flex, Text, Tooltip, Wrap, WrapItem } from "@chakra-ui/react"
import {
  BsBook,
  BsEnvelope,
  BsEye,
  BsMortarboard,
  BsPerson,
} from "react-icons/bs"

interface IconTextProps {
  text: string
  icon: React.ElementType
  label: string
}

const IconText = ({ text, icon: IconComponent, label }: IconTextProps) => {
  return (
    <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
      <IconComponent />
      <Wrap>
        <WrapItem>
          <Tooltip label={label} hasArrow arrowSize={15}>
            <Text>{text}</Text>
          </Tooltip>
        </WrapItem>
      </Wrap>
    </Flex>
  )
}

export const StudyInfo = () => {
  const { user } = Route.useLoaderData()

  return (
    <Flex align={"center"} wrap={"wrap"}>
      <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
        <BsEnvelope />
        <Text
          _hover={{
            color: "firma.text",
            textDecoration: "underline #6473FF",
          }}
        >
          <a href={`mailto:${user.username}`}>{user.username}</a>
        </Text>
      </Flex>
      <IconText
        text={`${user.studentProfile?.studyTrack}${String(user.studentProfile?.enrollmentYear).slice(2)}`}
        icon={BsBook}
        label={"Study track and enrollment year"}
      />

      <IconText
        text={user.studentProfile?.hasGraduated ? "Yes" : "No"}
        icon={BsMortarboard}
        label={"Has graduated?"}
      />

      <IconText
        text={user.studentProfile?.studentId ?? "-"}
        icon={BsPerson}
        label={"Student id"}
      />

      <IconText
        text={user.isAvailable ? "Yes" : "No"}
        icon={BsEye}
        label={"Is available for a new project?"}
      />
    </Flex>
  )
}
