import { courseAPI } from "@/services/API/course"
import { Course } from "@/types/course/response"
import { StudentStatus } from "@/types/user/enums"
import { Button, Flex } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { DropdownMenu } from "./drop-down-menu.tsx"
import { TwoColumnDropdownMenu } from "./two-column-drop-down-menu.tsx"

interface Props {
  studentStatus: StudentStatus
  setStudentStatus: (status: StudentStatus) => void
  markStudentAs: string | null
  setMarkStudentAs: (status: string | null) => void
}

const studentStatusOptions = [
  { label: "Active Students", status: StudentStatus.ACTIVE },
  { label: "Inactive Students", status: StudentStatus.INACTIVE },
  { label: "Graduated Students", status: StudentStatus.GRADUATED },
]

export const TableControls = ({
  studentStatus,
  setStudentStatus,
  markStudentAs,
  setMarkStudentAs,
}: Props) => {
  const [courses, setCourses] = useState<Course[]>([])
  const years = []
  const currentYear = new Date().getFullYear()
  const pastYears = 8
  for (let i = 0; i < pastYears; i++) {
    years.push(String(currentYear - i))
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courses = await courseAPI.getAll()
        setCourses(courses)
      } catch (error) {
        console.error("Failed to fetch courses:", error)
      }
    }
    fetchCourses()
  }, [])

  return (
    <Flex gap="8" alignItems="center" py="10px" wrap="wrap" w="100%">
      <EntriesDropDown />
      {studentStatusOptions.map(({ status, label }) => (
        <Button
          key={label}
          onClick={() => setStudentStatus(status)}
          variant={studentStatus === status ? "firma.main" : "white"}
          maxW="180px"
          h="50px"
          m="none"
        >
          {label}
        </Button>
      ))}
      <SearchBar />

      {studentStatus !== StudentStatus.GRADUATED && (
        <Flex gap="8" wrap="wrap">
          <TwoColumnDropdownMenu
            title="Course"
            column1={courses.map((course) => course.name)}
            column2={years}
          />
          <DropdownMenu
            title="Mark as"
            items={["Graduate"]} // TODO: Add inactive and active when added to backend
            selected={markStudentAs}
            setSelected={setMarkStudentAs}
            studentStatus={studentStatus}
          />
        </Flex>
      )}
    </Flex>
  )
}
