import { Route } from "@/routes/admin/courses/$courseId"
import { Course } from "@/types/course/response"
import { Box, Flex, Heading, Text } from "@chakra-ui/react"

export const InfoBox = () => {
  const course: Course = Route.useLoaderData()
  return (
    <Box w="70%">
      <Heading fontWeight={600} fontSize="35px">
        {course.name}
      </Heading>

      <Box border="1px" borderColor="#E9ECEF" my="20px" px="15px">
        <Text color="#8385A4">Course Teacher:</Text>
        <Text fontWeight={500} fontSize="20px">
          Placeholder
        </Text>
      </Box>

      <Flex border="1px" borderColor="#E9ECEF" direction="column">
        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course start</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course end</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Language</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Participants</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>
      </Flex>
    </Box>
  )
}
