import { Project, ProjectMember } from "@/types/project/response"
import { Flex, Text } from "@chakra-ui/react"
import { Tag } from "../../../components/tag"

interface Props {
  project: Project
  memberName?: string // Search by member name
}

export const GetScrumMaster = ({ project, memberName }: Props) => {
  /*
    This will check if there are any projectMembers in the project
    If there is a scrum master => sm will be shown
    Otherwise => first participant will be shown

    In case search by memberName and match is found => show that user

    ! If backend includes former members in projectMembers, handle that
  */

  const numberOfParticipants = project.projectMembers.length
  if (!numberOfParticipants) {
    return (
      <Text margin={"10px"} color={"firma.shade"}>
        No project members
      </Text>
    )
  }

  // If search by name -> show memberName
  if (memberName) {
    const member = project.projectMembers.find(
      ({ firstName, lastName }: ProjectMember) => {
        const name = `${firstName} ${lastName}`

        return name.toLowerCase().startsWith(memberName)
      }
    )

    if (member) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text m={"10px"} fontWeight={700} borderBottom={"2px solid #6473FF"}>
            {member.firstName} {member.lastName}
          </Text>

          {member.roles.map(
            (role) => member.roles && <Tag text={role.name} key={role.id} />
          )}

          <Tag
            text={`+${project.projectMembers.length}`}
            category={"projectMembersNumber"}
          />
        </Flex>
      )
    }
  }

  // If scrumMaster exists -> show scrumMaster
  const scrumMaster = project.projectMembers.find((member) =>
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

        {numberOfParticipants > 1 && (
          <Tag
            text={`+${numberOfParticipants - 1}`}
            category={"projectMembersNumber"}
          />
        )}
      </Flex>
    )
  }

  // Otherwise -> show first participant
  return (
    <Flex align={"baseline"} wrap={"wrap"}>
      <Text color={"firma.shade"} m={"10px"}>
        {`${project.projectMembers[0].firstName} ${project.projectMembers[0].lastName}`}
      </Text>

      {numberOfParticipants > 1 && (
        <Tag
          text={`+${numberOfParticipants - 1}`}
          category={"projectMembersNumber"}
        />
      )}
    </Flex>
  )
}
