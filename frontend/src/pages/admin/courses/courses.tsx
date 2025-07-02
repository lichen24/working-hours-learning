import { AdminLayout } from "@/layouts/admin"
import { Route } from "@/routes/admin/courses"
import { Box, Button, Flex, Heading } from "@chakra-ui/react"
import { TableControls } from "./components/course-table-controls"
import { CourseTable } from "./components/courses-table"

export const Courses = () => {
  const { courses, participants } = Route.useLoaderData()

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <Flex justifyContent="space-between">
          <Heading p="7" fontWeight={600}>
            Courses
          </Heading>
          <Button
            w="200px"
            h="50px"
            my="5"
            fontFamily="poppins"
            fontWeight={400}
            fontSize="24px"
          >
            Edit Course
          </Button>
        </Flex>

        <TableControls />
        <CourseTable courses={courses} participants={participants} />
        <Box h="1px" marginTop="50px" bgColor="#EBEDF0" />
      </Flex>
    </AdminLayout>
  )
}
