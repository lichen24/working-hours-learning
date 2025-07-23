import { useAuth } from "@/hooks/use-auth"
import { projectAPI } from "@/services/API/project"
import { ProjectStatus } from "@/types/project/enums"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, SimpleGrid, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

interface ProjectStats {
  count: number
  ongoing: number
  upcoming: number
  completed: number
}

export const ProjectStatbox = () => {
  const { user } = useAuth()
  const [projectStats, setProjectStats] = useState<ProjectStats>({
    count: 0,
    ongoing: 0,
    upcoming: 0,
    completed: 0,
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const projectResponse = await projectAPI.getPaginatedProjects()
        const projects = projectResponse.data

        setProjectStats({
          count: projectResponse.count,
          ongoing: projects.filter(
            (project) => project.status === ProjectStatus.ONGOING
          ).length,
          upcoming: projects.filter(
            (project) => project.status === ProjectStatus.UPCOMING
          ).length,
          completed: projects.filter(
            (project) => project.status === ProjectStatus.COMPLETED
          ).length,
        })
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load projects, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
  }, [])

  const boxOne = [
    {
      color: "#CCEDFF",
      label: "Total Projects",
      value: projectStats.count,
      colorTwo: "#34789E",
    },
    {
      color: "#CCFFD4",
      label: "Ongoing",
      value: projectStats.ongoing,
      colorTwo: "#2F953F",
    },
    {
      color: "#FFEECC",
      label: "Upcoming",
      value: projectStats.upcoming,
      colorTwo: "#DE9E21",
    },
    {
      color: "#6473FF",
      label: "Completed",
      value: projectStats.completed,
      colorTwo: "#FFFFFF",
    },
  ]

  return (
    <Box
      w="664px"
      h="172px"
      left="357px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      borderRadius="8px"
      p="15px"
    >
      <Text
        fontStyle="Poppins"
        fontSize="24px"
        color="#8385A4"
        fontWeight="500"
        mb="10px"
        lineHeight="36px"
      >
        Project Progress ({new Date().getFullYear()})
      </Text>

      <SimpleGrid columns={4} spacing={1}>
        {boxOne.map((box, index) => (
          <Box
            key={index}
            w="147px"
            h="93px"
            bg={box.color}
            borderRadius="8px"
            border={`1px solid ${box.colorTwo}`}
            position="relative"
            p="10px"
          >
            <Text
              position="absolute"
              top="15px"
              left="20px"
              fontSize="24px"
              fontWeight="500"
              color={box.colorTwo}
              fontStyle="Poppins"
            >
              {box.value}
            </Text>

            <Text
              position="absolute"
              bottom="10px"
              left="20px"
              fontSize="16px"
              color={box.colorTwo}
              fontWeight="500"
              fontStyle="Poppins"
            >
              {box.label}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}
