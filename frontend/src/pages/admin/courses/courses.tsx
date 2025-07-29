import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Box, Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
import { CourseTable } from "./components/courses-table"
import { CreateCourseModal } from "./components/create-course-modal"

export const Courses = () => {
  const [openModal, setOpenModal] = useState(false)
  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <Flex justifyContent="space-between">
          <AdminHeader title="Courses" />
          <Button
            w="200px"
            h="50px"
            my="5"
            p="5px"
            fontFamily="poppins"
            fontWeight={400}
            fontSize="24px"
            onClick={() => setOpenModal(true)}
          >
            {openModal && <CreateCourseModal closeModal={setOpenModal} />}
            Create course
          </Button>
        </Flex>

        <CourseTable />
        <Box h="1px" marginTop="50px" bgColor="#EBEDF0" />
      </Flex>
    </AdminLayout>
  )
}
