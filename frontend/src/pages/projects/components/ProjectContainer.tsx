import { Box, Text, Flex, Button } from "@chakra-ui/react"

interface ProjectContainerProps {
  data: {
    id: number
    projectName: string
    description: string
    projectStatus: string
    position: string
    projectType: string
    languages: string[]
    participants: {
      id: number
      name: string
      role: string
      profileLink: string
    }[]
    technologies: string[]
  }
}

export const ProjectContainer: React.FC<ProjectContainerProps> = ({ data }) => {
  return (
    <Box
      mt={"20px"}
      p={"20px"}
      bg={"white"}
      shadow="0px 2px 2px rgba(0, 0, 0, 0.15)"
    >
      <Flex>
        <Text>{data.projectName}</Text>
        <Button>{data.projectType}</Button>
        <Button>{data.projectStatus}</Button>
        <Button>{data.position}</Button>
      </Flex>

      <Text>{data.description}</Text>

      <Flex>
        <Text>Languages: {data.languages.join(", ")}</Text>
        <Text>Technologies: {data.technologies.join(", ")}</Text>
      </Flex>
    </Box>
  )
}
