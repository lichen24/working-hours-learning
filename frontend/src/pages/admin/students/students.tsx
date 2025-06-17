import { AdminLayout } from "@/layouts/admin"
import { Button, Flex, Heading } from "@chakra-ui/react"
import { useState } from "react"

import { CreateStudentModal } from "./components/create-student-modal"
import { StudentTable } from "./components/student-table"

export const Students = () => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <Flex justifyContent="space-between">
          <Heading p="7"> Students </Heading>
          <Button w="200px" h="50px" my="5" onClick={() => setOpenModal(true)}>
            Create Student
          </Button>
          {openModal && <CreateStudentModal closeModal={setOpenModal} />}
        </Flex>
        <Flex>
          <StudentTable />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
