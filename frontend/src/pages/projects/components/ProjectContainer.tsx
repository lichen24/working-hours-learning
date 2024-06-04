import { Box, Text, Flex, Spacer, Divider, Center } from "@chakra-ui/react"
import { Tag } from "../../../components/Tag"
import { ProjectProps, ProjectMembersProps } from "../../../types/ProjectProps"

export const ProjectContainer = ({
  project,
  memberName,
}: {
  project: ProjectProps
  memberName: string
}) => {
  const GetProjectManager: React.FC = () => {
    // This will check if there are any projectMembers in the project
    // If there is a project manager
    // Otherwise it will return the first participant name

    const numberOfParticipants = project.projectMembers?.length ?? 0
    if (numberOfParticipants === 0) {
      return <Text color={"firma.shade"}>No project members</Text>
    }

    const projectManager: ProjectMembersProps | undefined =
      project.projectMembers?.find(
        (participant: ProjectMembersProps) =>
          participant.role === "Project Manager"
      )

    let member = null

    // Normally show PM, but if member name search match -> show memberName
    if (memberName !== "") {
      member = project.projectMembers?.find((member: ProjectMembersProps) => {
        const name = member.firstName + " " + member.lastName
        return name.toLowerCase().startsWith(memberName)
      })
    }
    if (member) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text m={"10px"} fontWeight={700} borderBottom={"2px solid #6473FF"}>
            {member.firstName} {member.lastName}
          </Text>
          <Tag text={member.role} />
          <Tag
            text={`+${project.projectMembers?.length ?? 0 - 1}`}
            gategory={"projectMembersNumber"}
          />
        </Flex>
      )
    } else if (projectManager) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text color={"firma.shade"} m={"10px"}>
            {projectManager.firstName} {projectManager.lastName}
          </Text>

          <Tag text={projectManager.role} />

          {numberOfParticipants > 1 && (
            <Tag
              text={`+${numberOfParticipants - 1}`}
              gategory={"projectMembersNumber"}
            />
          )}
        </Flex>
      )
    } else {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text color={"firma.shade"} m={"10px"}>
            {project.projectMembers?.[0].firstName +
              " " +
              project.projectMembers?.[0].lastName ?? ""}
          </Text>

          <Tag text={project.projectMembers?.[0]?.role ?? ""} />
          {numberOfParticipants > 1 && (
            <Tag
              text={`+${numberOfParticipants - 1}`}
              gategory={"projectMembersNumber"}
            />
          )}
        </Flex>
      )
    }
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
          {project.projectName}
        </Text>

        <Tag text={project.projectType} gategory={"projectType"} />
        <Spacer />
        <Tag text={project.projectStatus} gategory={"projectStatus"} />
        {project.positions === "Open positions" && (
          <Tag text={project.positions} gategory={"positions"} />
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
              {project.languages?.length === 0 && "No language specified"}
              {project.languages?.join(", ")}
            </Text>
          </Flex>

          <Center>
            <Divider orientation={"vertical"} h={"50%"} />
          </Center>

          <Flex direction={"column"} ml={"40px"}>
            <Text fontWeight={600} m={"10px"} mb={0}>
              Participants
            </Text>

            <GetProjectManager />
          </Flex>
        </Flex>

        <Flex direction={"column"}>
          <Text fontWeight={600} m={"10px"} mb={0}>
            Technologies
          </Text>
          <Text color={"firma.shade"} m={"10px"}>
            {project.technologies?.length === 0 && "No technologies"}
            {project.technologies?.join("・")}
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
