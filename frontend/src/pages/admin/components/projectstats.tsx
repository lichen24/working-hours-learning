import { Box, Grid, SimpleGrid, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { projectServices } from "../../../services/API/project"

interface ProjectStats {
  total: number
  ongoing: number
  upcoming: number
  completed: number
}

export const ProjectStatbox = () => {
  const [projectStats, setProjectStats] = useState<ProjectStats>({
    total: 0,
    ongoing: 0,
    upcoming: 0,
    completed: 0,
  })

  useEffect(() => {
    const getProjects = async () => {
      try {
        const projects = await projectServices.getProjects()

        setProjectStats({
          total: projects.length,
          ongoing: projects.filter(
            (project: any) => project.status === "ONGOING"
          ).length,
          upcoming: projects.filter(
            (project: any) => project.status === "UPCOMING"
          ).length,
          completed: projects.filter(
            (project: any) => project.status === "COMPLETED"
          ).length,
        })
      } catch (error) {
        console.error("Failed to fetch projects:", error)
      }
    }

    getProjects()
  }, [])

  const boxOne = [
    {
      color: "#CCEDFF",
      label: `Total Projects (${projectStats.total})`,
      textColor: "#34789E",
      borderColor: "#34789E",
    },
    {
      color: "#CCFFD4",
      label: `Ongoing (${projectStats.ongoing})`,
      textColor: "#2F953F",
      borderColor: "#2F953F",
    },
    {
      color: "#FFEECC",
      label: `Upcoming (${projectStats.upcoming})`,
      textColor: "#DE9E21",
      borderColor: "#DE9E21",
    },
    {
      color: "#6473FF",
      label: `Completed (${projectStats.completed})`,
      textColor: "#FFFFFF",
      borderColor: "#3A4BB5",
    },
  ]
  return (
    <Grid templateColumns="repeat(3, auto)">
      <Box
        position="absolute"
        w="664px"
        h="172px"
        bg="#F8F9FA"
        border="1px solid #EBEDF0"
        top="193px"
        left="357px"
        borderRadius="8px"
        p="15px"
        ml="5px"
      >
        <Text
          fontStyle="Poppins"
          fontSize="24px"
          color="#8385A4"
          fontWeight="500"
          mb="10px"
          lineHeight="36px"
        >
          Project Progress (2024)
        </Text>

        <SimpleGrid columns={4} spacing={1}>
          {boxOne.map((box: any, index: number) => (
            <Box
              key={index}
              w="147px"
              h="93px"
              bg={box.color}
              display="flex"
              justifyContent="center"
              alignItems="flex-end"
              padding="10px"
              borderRadius="8px"
              border={`1px solid ${box.borderColor}`}
            >
              <Text
                fontSize="16px"
                color={box.textColor}
                fontWeight="500"
                fontStyle="Poppins"
              >
                {box.label}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Grid>
  )
}
