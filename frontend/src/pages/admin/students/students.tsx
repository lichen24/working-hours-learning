import { Button, Flex, Heading, Img } from "@chakra-ui/react"
import { useState } from "react"
import { AdminLayout } from "@/Layouts/admin"
import { AdminPanelContainer } from "../components/adminpanel-container"
import { SearchBar } from "../components/searchbar"
import { EntriesDropDown } from "./components/entries-drop-down"
import { DropDownMenu } from "./components/drop-down-menu"
import { StudentTable } from "./components/table"
import { CreateStudentModal } from "./components/create-student-modal"

export const Students = () => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column" w="1540px">
          <Flex justifyContent="space-between">
            <Heading p="7"> Students </Heading>
            <Button
              w="200px"
              h="50px"
              my="5"
              onClick={() => setOpenModal(true)}
            >
              Create Student
            </Button>
            {openModal && <CreateStudentModal closeModal={setOpenModal} />}
          </Flex>

          <Flex
            gap="35px"
            border="1px solid #EBEDF0"
            borderBottom="none"
            p="10px"
          >
            <Flex gap="35px">
              <EntriesDropDown />
              <Button w="180px" h="50px" m="none">
                Active Students
              </Button>
              <Button variant="white" w="180px" h="50px" m="none">
                Inactive Students
              </Button>
              <Button variant="white" w="180px" h="50px" m="none">
                Graduated Students
              </Button>
              <SearchBar />
              <DropDownMenu title="Course" option="Select" />
              <DropDownMenu title="Mark" option="All type" />
            </Flex>
          </Flex>

          <StudentTable />
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
