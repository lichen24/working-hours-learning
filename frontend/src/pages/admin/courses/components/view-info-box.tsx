import { Route } from "@/routes/admin/courses/$courseId"
import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import dayjs from "dayjs"

export const InfoBox = () => {
  const { course } = Route.useLoaderData()

  return (
    <Box w="70%">
      <Heading fontWeight={600} fontSize="35px">
        {course.name}
      </Heading>

      <Flex border="1px" borderColor="#E9ECEF" direction="column" mt="30px">
        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course start</Text>
          </Box>
          <Box px="15px">
            <Text>
              {" "}
              {(course.startDate &&
                dayjs(course.startDate).format("DD-MM-YYYY")) ||
                "-"}
            </Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course end</Text>
          </Box>
          <Box px="15px">
            <Text>
              {(course.endDate && dayjs(course.endDate).format("DD-MM-YYYY")) ||
                "-"}
            </Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Participants</Text>
          </Box>
          <Box px="15px">
            <Text>{course.studentsOnCourse.length || 0}</Text>
          </Box>
        </Flex>
      </Flex>
    </Box>
  )
}
