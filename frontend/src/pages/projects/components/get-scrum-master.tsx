import { Project } from "@/types/project/response"
import { Flex, Text } from "@chakra-ui/react"
import { Tag } from "../../../components/tag"

interface Props {
  project: Project
  memberName?: string // Search by member name
}

export const GetScrumMaster = ({ project, memberName }: Props) => {
  // Only include active members
  const activeMembers = project.projectMembers.filter(
    (member) => !member.roles.some((role) => role.leftAt) // or member.leftAt if it's on member
  )

  if (!activeMembers.length) {
    return (
      <Text margin={"10px"} color={"firma.shade"}>
        No active project members
      </Text>
    )
  }

  // Search by name if provided
  if (memberName) {
    const member = activeMembers.find(({ firstName, lastName }) =>
      `${firstName} ${lastName}`
        .toLowerCase()
        .startsWith(memberName.toLowerCase().trim())
    )

    if (member) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text m={"10px"} fontWeight={700} borderBottom={"2px solid #6473FF"}>
            {member.firstName} {member.lastName}
          </Text>

          {member.roles.map((role) => (
            <Tag text={role.name} key={role.id} />
          ))}

          <Tag
            text={`+${activeMembers.length}`}
            category={"projectMembersNumber"}
          />
        </Flex>
      )
    }
  }

  // Get current Scrum Master
  const scrumMaster = activeMembers.find((member) =>
    member.roles.some((role) =>
      role.name.toLowerCase().includes("scrum master")
    )
  )

  if (scrumMaster) {
    const { firstName, lastName } = scrumMaster

    return (
      <Flex align={"baseline"} wrap={"wrap"}>
        <Text color={"firma.shade"} m={"10px"}>
          {firstName} {lastName}
        </Text>

        <Tag key={"scrum master"} text={"scrum master"} />

        {activeMembers.length > 1 && (
          <Tag
            text={`+${activeMembers.length - 1}`}
            category={"projectMembersNumber"}
          />
        )}
      </Flex>
    )
  }

  // Fallback -> first active member
  const firstMember = activeMembers[0]

  return (
    <Flex align={"baseline"} wrap={"wrap"}>
      <Text color={"firma.shade"} m={"10px"}>
        {firstMember.firstName} {firstMember.lastName}
      </Text>

      {activeMembers.length > 1 && (
        <Tag
          text={`+${activeMembers.length - 1}`}
          category={"projectMembersNumber"}
        />
      )}
    </Flex>
  )
}
