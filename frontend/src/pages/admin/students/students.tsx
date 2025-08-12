import { AdminLayout } from "@/layouts/admin"
import { Flex, Button } from "@chakra-ui/react"
import { useState } from "react"
import { AdminHeader } from "../components/admin-header"
import { CreateStudentModal } from "./components/create-student-modal"
import { StudentTable } from "./components/student-table"

export const Students = () => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px" w="100%">
        <AdminHeader
          title="Students"
          buttonText={
            <Button
            whiteSpace="normal"
            >
          Create Student
          </Button>
           }
          onButtonClick={() => setOpenModal(true)}
        />
        {openModal && <CreateStudentModal closeModal={setOpenModal} />}
        <Flex>
          <StudentTable />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
