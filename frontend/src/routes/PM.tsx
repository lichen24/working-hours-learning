import { projectAPI } from "@/services/API/project"
import { Project, ProjectMember } from "@/types/project/response"
import { Privilege } from "@/types/user/enums"
import { UserSimple } from "@/types/user/response"
import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { useEffect, useState } from "react"

export const Route = createFileRoute("/PM")({
  beforeLoad: async ({ context }) => {
    const user: UserSimple | null = context.auth.user
    if (!user || user.privilege !== Privilege.PM) {
      throw redirect({ to: "/" })
    }
  },
  component: ({ context }) => <PMProjectsPage userId={context.auth.user?.id} />,
})

function PMProjectsPage({ userId }: { userId: string | undefined }) {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    const fetchPMProjects = async () => {
      try {
        const allProjects: Project[] = await projectAPI.getAll()
        const pmProjects = allProjects.filter((project) =>
          project.projectMembers.some(
            (member: ProjectMember) =>
              member.userId === userId && member.roles.includes("PM")
          )
        )
        setProjects(pmProjects)
      } catch (error) {
        console.error("Error fetching projects:", error)
      }
    }

    if (userId) {
      fetchPMProjects()
    }
  }, [userId])

  return (
    <Box p={5} textAlign="center">
      <Heading mb={5}>My Projects</Heading>
      <Flex direction="column" align="center">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Box
              key={project.id}
              p={3}
              border="1px solid gray"
              borderRadius="md"
              m={2}
              w="60%"
            >
              <Heading size="md">{project.name}</Heading>
              <Text>{project.description}</Text>
            </Box>
          ))
        ) : (
          <Text>No projects assigned.</Text>
        )}
      </Flex>
    </Box>
  )
}
