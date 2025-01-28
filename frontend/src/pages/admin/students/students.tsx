import { Button, Flex, Heading, Img } from "@chakra-ui/react"
import { useState, useEffect } from "react"
import { AdminLayout } from "@/Layouts/admin"
import { AdminPanelContainer } from "../components/adminpanel-container"
import { SearchBar } from "../components/searchbar"
import { EntriesDropDown } from "./components/entries-drop-down"
import { DropDownMenu } from "./components/drop-down-menu"
import { ActiveStudentTable, GraduatedStudentTable } from "./components/table"
import { CreateStudentModal } from "./components/create-student-modal"
import { getActiveStudents } from "@/services/API/admin-students.ts"
// import { Student } from "@/types/admin-student"

export const Students = () => {
  const [openModal, setOpenModal] = useState(false)

  const studentStatus = [
    "Active Students",
    "Inactive Students",
    "Graduated Students",
  ]
  const [active, setActive] = useState(studentStatus[0])

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const activeStudents = await getActiveStudents()
        console.log("Active students:", activeStudents)
      } catch (error) {
        console.error("Failed to fetch students:", error)
      }
    }

    fetchStudents()
  }, [])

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
              {studentStatus.map((studentStatus, index) => (
                <Button
                  key={index}
                  isActive={active === studentStatus}
                  onClick={() => setActive(studentStatus)}
                  variant={active === studentStatus ? "blue" : "white"}
                  w="180px"
                  h="50px"
                  m="none"
                >
                  {studentStatus}
                </Button>
              ))}
              <SearchBar />
              <DropDownMenu title="Course" option="Select" />
              <DropDownMenu title="Mark" option="All type" />
            </Flex>
          </Flex>

          {/* Showing different tables based on active state set by the button */}
          {active === "Active Students" ? (
            <ActiveStudentTable />
          ) : active === "Graduated Students" ? (
            <GraduatedStudentTable />
          ) : (
            <ActiveStudentTable />
          )}
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
