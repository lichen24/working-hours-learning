import { Box, Center, Divider, Flex, Spacer, Text } from "@chakra-ui/react"
import { Tag } from "../../../components/tag"
import { Project, ProjectMember } from "../../../types/project"

interface Props {
  project: Project
  memberName?: string
}

export const ProjectContainer = ({ project, memberName }: Props) => {
  const ProjectManager = () => {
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

    const projectManager: ProjectMember | undefined =
      project.projectMembers.find(({ roles }) =>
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

  return (
    <Box
      my={"10px"}
      p={"10px"}
      bg={"white"}
      border={"1px solid #E2E8F0"}
      _hover={{
        border: "1px solid white",
        shadow: "0px 4px 4px rgba(0, 0, 0, 0.15)",
      }}
    >
      {/* Project name and the status indicators */}
      <Flex mb={"10px"} wrap={"wrap"} align={"center"}>
        <Text
          fontSize={"24px"}
          fontWeight={600}
          color={"firma.text"}
          m={"10px"}
          flexShrink={0}
        >
          {project.name}
        </Text>

        <Tag text={project.type} category={"projectType"} />

        <Spacer />

        <Tag text={project.status} category={"projectStatus"} />
        {project.openPositionsOnProject.some(({ count }) => count > 0) && (
          <Tag text="Open positions" category={"positions"} />
        )}
      </Flex>

      {/* Description */}
      <Text
        fontSize={"16px"}
        fontWeight={400}
        lineHeight={"24px"}
        color={"firma.shade"}
        m={"10px"}
        maxBlockSize={"100px"}
        overflow={"hidden"}
      >
        {project.description}
      </Text>

      {/* Languages, projectMembers, and technologies */}
      <Flex direction={"column"} wrap={"wrap"}>
        <Flex>
          <Flex direction={"column"} mr={"40px"}>
            <Text fontWeight={600} m={"10px"} mb={0}>
              Language
            </Text>

            <Text color={"firma.shade"} m={"10px"}>
              {project.languages.length
                ? project.languages.map(({ name }) => name).join(", ")
                : "No language specified"}
            </Text>
          </Flex>

          <Center>
            <Divider orientation={"vertical"} h={"50%"} />
          </Center>

          <Flex direction={"column"} ml={"40px"}>
            <Text fontWeight={600} m={"10px"} mb={0}>
              Participants
            </Text>

            <ProjectManager />
          </Flex>
        </Flex>

        <Flex direction={"column"}>
          <Text fontWeight={600} m={"10px"} mb={0}>
            Technologies
          </Text>

          <Text color={"firma.shade"} m={"10px"}>
            {project.skillsInProject.length
              ? project.skillsInProject.join("・")
              : "No technologies"}
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
