import { Box, Text, Flex, Spacer, Divider, Center } from "@chakra-ui/react"
import { Tag } from "../../../components/Tag"

interface ProjectContainerProps {
  data: {
    id: string
    projectName: string
    description: string
    projectStatus: string
    positions: string
    projectType: string
    languages: string[]
    participants?:
      | {
          id?: string | undefined
          name?: string | undefined
          role?: string | undefined
          profileLink?: string | undefined
        }[]
      | undefined
    technologies: string[]
  }
  memberName: string
}

export const ProjectContainer = ({
  data,
  memberName,
}: ProjectContainerProps) => {
  const GetProjectManager: React.FC = () => {
    // This will check if there are any participants in the project
    // If there is a project manager
    // Otherwise it will return the first participant name

    const numberOfParticipants = data.participants?.length ?? 0
    if (numberOfParticipants === 0) {
      return <Text color={"firma.shade"}>No participants</Text>
    }

    const projectManager = data.participants?.find(
      (participant) => participant.role === "Project Manager"
    )

    let member = null
    // Normally show PM, but if member name search match -> show memberName
    if (memberName !== "") {
      member = data.participants?.find((participant) =>
        participant.name?.toLowerCase().startsWith(memberName)
      )
    }
    if (member) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text m={"10px"} fontWeight={700} borderBottom={"2px solid #6473FF"}>
            {member?.name}
          </Text>
          <Tag text={member?.role} />
          <Tag
            text={`+${data.participants?.length ?? 0 - 1}`}
            gategory={"participantsNumber"}
          />
        </Flex>
      )
    } else if (projectManager) {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text color={"firma.shade"} m={"10px"}>
            {projectManager.name}
          </Text>

          <Tag text={projectManager.role} />

          {numberOfParticipants > 1 && (
            <Tag
              text={`+${numberOfParticipants - 1}`}
              gategory={"participantsNumber"}
            />
          )}
        </Flex>
      )
    } else {
      return (
        <Flex align={"baseline"} wrap={"wrap"}>
          <Text color={"firma.shade"} m={"10px"}>
            {data.participants?.[0]?.name ?? ""}
          </Text>

          <Tag text={data.participants?.[0]?.role ?? ""} />
          {numberOfParticipants > 1 && (
            <Tag
              text={`+${numberOfParticipants - 1}`}
              gategory={"participantsNumber"}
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
          {data.projectName}
        </Text>

        <Tag text={data.projectType} gategory={"projectType"} />
        <Spacer />
        <Tag text={data.projectStatus} gategory={"projectStatus"} />
        {data.positions === "Open positions" && (
          <Tag text={data.positions} gategory={"positions"} />
        )}
      </Flex>

      {/* Description */}
      <Text
        fontSize={"16px"}
        fontWeight={400}
        lineHeight={"24px"}
        color={"firma.shade"}
        m={"10px"}
      >
        {data.description}
      </Text>

      {/* Languages, participants, and technologies */}
      <Flex direction={"column"} wrap={"wrap"}>
        <Flex>
          <Flex direction={"column"} mr={"40px"}>
            <Text fontWeight={600} m={"10px"} mb={0}>
              Language(s)
            </Text>
            <Text color={"firma.shade"} m={"10px"}>
              {data.languages.join(", ")}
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
            {data.technologies.join("・")}
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
