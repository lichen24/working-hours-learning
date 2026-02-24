import type { Project } from "@/types/project/response"
import { Box, Center, Divider, Flex, Spacer, Text } from "@chakra-ui/react"
import { Tag } from "../../../components/tag"
import { GetScrumMaster } from "./get-scrum-master"

interface Props {
  project: Project
  memberName?: string
}

export const ProjectContainer = ({ project, memberName }: Props) => {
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

        <Tag
          text={
            project.status.charAt(0).toUpperCase() +
            project.status.slice(1).toLowerCase()
          }
          category={"projectStatus"}
        />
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

            <GetScrumMaster project={project} memberName={memberName} />
          </Flex>
        </Flex>

        <Flex direction={"column"}>
          <Text fontWeight={600} m={"10px"} mb={0}>
            Technologies
          </Text>

          <Text color={"firma.shade"} m={"10px"}>
            {project.skillsInProject.length
              ? `${project.skillsInProject.map((skill) => skill.name).join(", ")}`
              : "No technologies"}
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
