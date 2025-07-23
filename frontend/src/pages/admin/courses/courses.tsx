import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Route } from "@/routes/admin/courses"
import { Box, Button, Flex } from "@chakra-ui/react"
import { TableControls } from "./components/course-table-controls"
import { CourseTable } from "./components/courses-table"

interface Props {
  setTake: (take: number) => void
}

export const Courses = ({ setTake }: Props) => {
  const { courses, participants } = Route.useLoaderData()

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <Flex justifyContent="space-between">
          <AdminHeader
            title="Courses"
            onButtonClick={() => console.log("TODO: the implementation")}
          />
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

        <TableControls setTake={setTake} />
        <CourseTable courses={courses} participants={participants} />
        <Box h="1px" marginTop="50px" bgColor="#EBEDF0" />
      </Flex>
    </AdminLayout>
  )
}
