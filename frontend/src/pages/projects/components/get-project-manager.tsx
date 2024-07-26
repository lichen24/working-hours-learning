import { Flex, Text } from "@chakra-ui/react"
import { Tag } from "../../../components/tag"
import { Project, ProjectMember } from "../../../types/project"

interface Props {
  project: Project
  memberName?: string
}

export const GetProjectManager = ({ project, memberName }: Props) => {
  // This will check if there are any projectMembers in the project
  // If there is a project manager
  // Otherwise it will return the first participant name

  const numberOfParticipants = project.projectMembers.length

  if (!numberOfParticipants) {
    return (
      <Text margin={"10px"} color={"firma.shade"}>
        No project members
      </Text>
    )
  }

  const projectManager: ProjectMember | undefined = project.projectMembers.find(
    ({ roles }) =>
      roles.some((role) => {
        role.toLowerCase() === "project manager"
      })
  )

  let member = null

  // Normally show PM, but if member name search match -> show memberName
  if (memberName) {
    member = project.projectMembers.find(
      ({ firstName, lastName }: ProjectMember) => {
        const name = `${firstName} ${lastName}`
        return name.toLowerCase().startsWith(memberName)
      }
    )
  }

  if (member) {
    return (
      <Flex align={"baseline"} wrap={"wrap"}>
        <Text m={"10px"} fontWeight={700} borderBottom={"2px solid #6473FF"}>
          {member.firstName} {member.lastName}
        </Text>

        {member.roles.map((role) => member.roles && <Tag text={role} />)}
        <Tag
          text={`+${project.projectMembers.length}`}
          category={"projectMembersNumber"}
        />
      </Flex>
    )
  } else if (projectManager) {
    const { firstName, lastName, roles } = projectManager

    return (
      <Flex align={"baseline"} wrap={"wrap"}>
        <Text color={"firma.shade"} m={"10px"}>
          {firstName} {lastName}
        </Text>

        {roles.map((role) => {
          return <Tag key={role} text={role} />
        })}

        {numberOfParticipants > 1 && (
          <Tag
            text={`+${numberOfParticipants - 1}`}
            category={"projectMembersNumber"}
          />
        )}
      </Flex>
    )
  }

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

      {/* FIXME: decide what to do with this.
                   currently only shows the role of the first 
                   member in projectMembers */}
      {/* {project.projectMembers[0].roles.map((role) => {
          return <Tag key={role} text={role} />
        })} */}
    </Flex>
  )
}
