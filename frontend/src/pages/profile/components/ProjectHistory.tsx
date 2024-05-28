import { useEffect } from "react"
import { Flex, Text } from "@chakra-ui/react"

export const ProjectHistory: React.FC = () => {
  useEffect(() => {
    console.log("Fetching project history...")
  }, [])

  return (
    <Flex>
      <Text>Project History</Text>
    </Flex>
  )
}
